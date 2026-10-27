<#
.SYNOPSIS
    Shared helpers for generating the Apache .htaccess from config/deploy.config.json.

.DESCRIPTION
    Everything in this file is pure: it takes a config object and returns the
    text of an .htaccess. scripts/post-build.ps1 calls it to write
    frontend/out/.htaccess and scripts/generate-htaccess.ps1 exposes it on the
    command line. Because both paths go through the same function, the two
    copies of the file can never drift apart again.
#>

Set-StrictMode -Version Latest

function Get-DeployConfig {
    <#
    .SYNOPSIS
        Loads and returns config/deploy.config.json.
    #>
    [CmdletBinding()]
    param(
        [Parameter(Mandatory)]
        [string] $RepoRoot
    )

    $path = Join-Path $RepoRoot 'config\deploy.config.json'
    if (-not (Test-Path -LiteralPath $path)) {
        throw "Deploy config not found: $path"
    }

    $config = Get-Content -LiteralPath $path -Raw | ConvertFrom-Json

    if ($null -eq $config.maintenance) { throw 'config.maintenance is missing.' }
    if ($null -eq $config.maintenance.allowlist) { throw 'config.maintenance.allowlist is missing.' }
    if ([string]::IsNullOrWhiteSpace($config.maintenance.page)) { throw 'config.maintenance.page is missing.' }

    return $config
}

function ConvertTo-RegexLiteral {
    <#
    .SYNOPSIS
        Escapes regex metacharacters in a plain string.
    #>
    [CmdletBinding()]
    param(
        [Parameter(Mandatory)]
        [string] $Value
    )
    return [regex]::Escape($Value)
}

function ConvertFrom-Ipv4Cidr {
    <#
    .SYNOPSIS
        Turns 203.0.113.0/24 into the anchored regex fragment ^203\.0\.113\.

    .DESCRIPTION
        Returns a prefix match rather than an exact match so a whole subnet
        (for example a home router's dynamic block) can be allowlisted.
        203.0.113.0/24 becomes ^203\.0\.113\. - the trailing escaped dot is
        kept deliberately so it cannot also match 203.0.1130.x.
    #>
    [CmdletBinding()]
    param(
        [Parameter(Mandatory)]
        [string] $Cidr
    )

    $bitsLeft = 0
    if ($Cidr -notmatch '^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})/(\d{1,2})$') {
        throw "Not a valid IPv4 CIDR: $Cidr"
    }

    $octets = @([int]$Matches[1], [int]$Matches[2], [int]$Matches[3], [int]$Matches[4])
    $bitsLeft = [int]$Matches[5]

    if ($bitsLeft -gt 32) { throw "Prefix length out of range in $Cidr" }
    if ($bitsLeft -eq 0) {
        throw "Refusing to allowlist $Cidr - a /0 would allow the entire internet."
    }
    foreach ($o in $octets) {
        if ($o -lt 0 -or $o -gt 255) { throw "Octet out of range in $Cidr" }
    }

    $sb = [System.Text.StringBuilder]::new()
    [void]$sb.Append('^')

    for ($i = 0; $i -lt 4 -and $bitsLeft -gt 0; $i++) {
        if ($bitsLeft -ge 8) {
            [void]$sb.Append(($octets[$i]).ToString())
            [void]$sb.Append('\.')
            $bitsLeft -= 8
        }
        else {
            $mask = (0xFF -shl (8 - $bitsLeft)) -band 0xFF
            [void]$sb.Append(($octets[$i] -band $mask).ToString())
            [void]$sb.Append('\.')
            $bitsLeft = 0
        }
    }

    return $sb.ToString()
}

function ConvertTo-AllowEntryRegex {
    <#
    .SYNOPSIS
        Turns one allowlist entry into regex fragments.

    .DESCRIPTION
        Returns an object with:
          Exact   - anchored pattern for REMOTE_ADDR / CF-Connecting-IP
          Contained - "somewhere in a comma separated list" pattern, for
                      X-Forwarded-For which arrives as "a.b.c.d, e.f.g.h"

        Accepted forms:
          127.0.0.1        exact IPv4
          ::1              exact IPv6
          203.0.113.0/24   IPv4 subnet
          re:^2001:db8     raw regex, used verbatim
    #>
    [CmdletBinding()]
    param(
        [Parameter(Mandatory)]
        [string] $Entry
    )

    $value = $Entry.Trim()
    if ([string]::IsNullOrWhiteSpace($value)) {
        throw 'Empty allowlist entry.'
    }

    if ($value -match '^re:(.+)$') {
        $raw = $Matches[1]
        $anchored = if ($raw.StartsWith('^')) { $raw } else { '^' + $raw }
        return [pscustomobject]@{ Exact = $anchored; Contained = "(^|,\s*)$($anchored -replace '^\^', '')" }
    }

    if ($value -match '/') {
        $ip = ($value -split '/')[0]
        if ($ip -match '^\d{1,3}(\.\d{1,3}){3}$') {
            $prefix = ConvertFrom-Ipv4Cidr -Cidr $value
            return [pscustomobject]@{ Exact = $prefix; Contained = "(^|,\s*)$($prefix -replace '^\^', '')" }
        }
        throw "Unsupported CIDR (only IPv4 CIDR is supported): $value"
    }

    if ($value -match '^\d{1,3}(\.\d{1,3}){3}$') {
        foreach ($o in ($value -split '\.')) {
            if ([int]$o -gt 255) { throw "Not a valid IPv4 address: $value" }
        }
        $exact = '^' + (ConvertTo-RegexLiteral -Value $value) + '$'
        return [pscustomobject]@{ Exact = $exact; Contained = "(^|,\s*)" + (ConvertTo-RegexLiteral -Value $value) + "($|[,\s])" }
    }

    if ($value -match '^[0-9A-Fa-f:]+$') {
        $exact = '^' + (ConvertTo-RegexLiteral -Value $value) + '$'
        return [pscustomobject]@{ Exact = $exact; Contained = "(^|,\s*)" + (ConvertTo-RegexLiteral -Value $value) + "($|[,\s])" }
    }

    throw "Unrecognised allowlist entry '$Entry'. Use an IP, an IPv4 CIDR, or 're:<regex>'."
}

function Get-CompiledAllowlist {
    <#
    .SYNOPSIS
        Compiles every allowlist entry, skipping duplicates and preserving order.
    #>
    [CmdletBinding()]
    param(
        [Parameter(Mandatory)] [object] $Maintenance
    )

    $entries = @()
    $seen = [System.Collections.Generic.HashSet[string]]::new()

    foreach ($e in @($Maintenance.allowlist)) {
        $compiled = ConvertTo-AllowEntryRegex -Entry ([string]$e)
        $key = "$($compiled.Exact)|$($compiled.Contained)"
        if ($seen.Add($key)) { $entries += [pscustomobject]@{ Source = [string]$e; Compiled = $compiled } }
    }

    foreach ($e in @($Maintenance.allowlistExtraRegex)) {
        $compiled = ConvertTo-AllowEntryRegex -Entry ("re:" + [string]$e)
        $key = "$($compiled.Exact)|$($compiled.Contained)"
        if ($seen.Add($key)) { $entries += [pscustomobject]@{ Source = "re:$e"; Compiled = $compiled } }
    }

    return $entries
}

function New-MaintenanceCondLines {
    <#
    .SYNOPSIS
        Builds the RewriteCond chain that yields "client is not allowlisted".

    .DESCRIPTION
        The chain is a plain AND of negations. A client is let through when any
        single condition fails, which is exactly "REMOTE_ADDR matches the
        allowlist". Missing headers expand to an empty string, never match, and
        therefore do not block legitimate traffic.

        The Cloudflare / reverse-proxy chain is opt-in via -TrustProxyHeaders.
        When it is off (the default, and what maintenance.trustProxyHeaders
        resolves to) only REMOTE_ADDR is trusted, which is the only way to make
        the gate strict: with the proxy checks present, a forged
        X-Forwarded-For header is enough to walk past it.
    #>
    [CmdletBinding()]
    param(
        [Parameter(Mandatory)] [object] $Entries,
        [bool] $TrustProxyHeaders
    )

    $lines = [System.Collections.Generic.List[string]]::new()

    foreach ($e in $Entries) {
        $lines.Add("RewriteCond `%{REMOTE_ADDR} !$($e.Compiled.Exact) [NC]")
    }

    # Opt-in only. With these checks present a client can walk past the gate
    # by sending a forged X-Forwarded-For that contains an allowlisted address,
    # so they may only be emitted when maintenance.trustProxyHeaders is true -
    # i.e. when a proxy in front of Apache really does set those headers.
    # Failing closed (absent/false => no proxy checks) keeps strict gating the
    # default.
    if ($Entries.Count -gt 0 -and $TrustProxyHeaders) {
        $lines.Add('')
        $lines.Add('# Reverse-proxy / CDN aware checks. Only active when the host sits')
        $lines.Add('# behind Cloudflare or a load balancer. MUST be removed when the')
        $lines.Add('# maintenance block is switched off - a spoofed header would')
        $lines.Add('# otherwise be enough to bypass the gate.')
        foreach ($e in $Entries) {
            $lines.Add("RewriteCond `%{HTTP_CF_CONNECTING_IP} !$($e.Compiled.Exact) [NC]")
        }
        foreach ($e in $Entries) {
            $lines.Add("RewriteCond `%{HTTP_X_FORWARDED_FOR} !$($e.Compiled.Contained) [NC]")
        }
    }

    return $lines
}

function Assert-BypassPathsReachable {
    <#
    .SYNOPSIS
        Fails loudly if any bypass path would not actually match its own rule.

    .DESCRIPTION
        A bypass that does not match means the gate applies to something it was
        meant to let through. The worst case is a maintenance page that gates
        itself into a 503 loop, so this is checked at generation time rather
        than discovered on the server.
    #>
    [CmdletBinding()]
    param(
        [Parameter(Mandatory)] [object] $Maintenance
    )

    foreach ($p in @($Maintenance.bypassPaths)) {
        if ([string]::IsNullOrWhiteSpace($p)) {
            throw 'bypassPaths contains an empty entry.'
        }
        if (-not $p.StartsWith('/')) {
            throw "bypassPath '$p' must start with '/' - REQUEST_URI includes the leading slash."
        }

        $pattern = '^' + (ConvertTo-RegexLiteral -Value $p) + '$'
        if ($p -notmatch $pattern) {
            throw "bypassPath '$p' does not match its own generated pattern '$pattern'."
        }
    }
}

function New-HtAccessContent {
    <#
    .SYNOPSIS
        Produces the complete .htaccess text for the deployment root.

    .PARAMETER Config
        The object returned by Get-DeployConfig.

    .PARAMETER ForceLive
        Ignore maintenance.enabled and emit a public site.
    #>
    [CmdletBinding()]
    param(
        [Parameter(Mandatory)] [object] $Config,
        [switch] $ForceLive
    )

    $m = $Config.maintenance
    $isLive = $ForceLive.IsPresent -or (-not $m.enabled)
    $entries = Get-CompiledAllowlist -Maintenance $m
    $page = $m.page
    $pageNoSlash = $page.TrimStart('/')

    if (-not $isLive) {
        Assert-BypassPathsReachable -Maintenance $m
        if (-not $page.StartsWith('/')) {
            throw "maintenance.page '$page' must start with '/'."
        }
    }

    $sb = [System.Collections.Generic.List[string]]::new()

    $sb.Add('# ---------------------------------------------------------------------------')
    $sb.Add('#  DECL - generated by scripts/post-build.ps1 from config/deploy.config.json')
    $sb.Add('#  DO NOT EDIT BY HAND. A rebuild overwrites this file.')
    $sb.Add('# ---------------------------------------------------------------------------')
    $sb.Add('')
    $sb.Add('RewriteEngine On')
    $sb.Add('RewriteBase /')
    $sb.Add('')

    # Serve the maintenance page from its own internal subrequest without
    # letting any rule touch it again. When the gate fires, Apache answers the
    # ErrorDocument 503 subrequest by re-running this file from the top: the
    # HTTPS redirect below and the gate's own rules both see that request, and
    # a second redirect/503 during an error subrequest makes Apache abort the
    # whole thing - the visitor gets a bare 500 instead of the maintenance
    # page. REDIRECT_STATUS is set only on internal error redirects, so an
    # ordinary request can never match this and normal traffic is unaffected.
    # [END] is required rather than [L]: it stops further rewriting outright,
    # so the subrequest cannot be re-processed.
    if (-not $isLive) {
        $sb.Add('# Break the ErrorDocument loop: serve the maintenance page straight')
        $sb.Add('# from its internal subrequest, before anything else can rewrite it.')
        $sb.Add("RewriteCond `%{ENV:REDIRECT_STATUS} ^$($m.statusCode)`$")
        $sb.Add("RewriteCond `%{REQUEST_URI} !^$((ConvertTo-RegexLiteral -Value $page))`$ [NC]")
        $sb.Add("RewriteRule ^ $page [END]")
        $sb.Add('')
    }

    $sb.Add('# Force HTTPS')
    $sb.Add('RewriteCond %{HTTPS} off')
    $sb.Add('RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]')
    $sb.Add('')
    $sb.Add('DirectoryIndex index.html index.php')
    $sb.Add('Options -Indexes')
    $sb.Add('')
    $sb.Add('# Never advertise directory listings, .env files or editor leftovers.')
    $sb.Add('<FilesMatch "^\.">')
    $sb.Add('  Require all denied')
    $sb.Add('</FilesMatch>')
    $sb.Add('')

    # ---------------------------------------------------------------- maintenance
    if ($isLive) {
        $sb.Add('# ===========================================================================')
        $sb.Add('#  MAINTENANCE GATE: DISABLED - the site is public.')
        $sb.Add('#  Re-enable with  maintenance.enabled: true  in config/deploy.config.json')
        $sb.Add('# ===========================================================================')
        $sb.Add('')
    }
    else {
        $sb.Add('# ===========================================================================')
        $sb.Add('#  PRIVATE PREVIEW GATE')
        $sb.Add('#')
        $sb.Add('#  Visitors outside the allowlist below receive the maintenance page.')
        $sb.Add('#  Everyone else gets the real site. Allowlisted networks:')
        foreach ($e in $entries) { $sb.Add("#    $($e.Source)") }
        $sb.Add('#')
        $sb.Add('#  Adding a network: edit maintenance.allowlist in')
        $sb.Add('#  config/deploy.config.json and rebuild. To open the site to the')
        $sb.Add('#  whole internet: set maintenance.enabled to false and rebuild.')
        $sb.Add('# ===========================================================================')
        $sb.Add('')
        foreach ($line in (New-MaintenanceCondLines -Entries $entries -TrustProxyHeaders ([bool]$m.trustProxyHeaders))) { $sb.Add($line) }
        $sb.Add('')
        $sb.Add('# Requests that must survive the gate so the maintenance page itself')
        $sb.Add('# renders and the health check stays reachable.')
        $sb.Add('# NOTE: REQUEST_URI includes the leading slash, so these patterns keep it.')
        $sb.Add('# Omitting it would make the gate match its own maintenance page.')
        $sb.Add("RewriteCond `%{REQUEST_URI} !^$((ConvertTo-RegexLiteral -Value $page))`$ [NC]")
        foreach ($p in @($m.bypassPaths | Where-Object { $_ -ne $page })) {
            $escaped = ConvertTo-RegexLiteral -Value $p
            $sb.Add("RewriteCond `%{REQUEST_URI} !^$escaped`$ [NC]")
        }
        if (@($m.bypassExtensions).Count -gt 0) {
            $exts = (@($m.bypassExtensions) | ForEach-Object { ConvertTo-RegexLiteral -Value ([string]$_) }) -join '|'
            $sb.Add("RewriteCond `%{REQUEST_URI} !\.(?:$exts)$ [NC]")
        }
        $sb.Add('')
        $sb.Add('# Match nothing and set the real status; ErrorDocument then serves the page.')
        $sb.Add("RewriteRule ^(.*)$ - [R=$($m.statusCode),L]")
        $sb.Add('')
        $sb.Add("ErrorDocument $($m.statusCode) $page")
        $sb.Add('')
        $sb.Add('<IfModule mod_headers.c>')
        $sb.Add("  <FilesMatch `"$(ConvertTo-RegexLiteral -Value $pageNoSlash)$`">")
        $sb.Add("    Header set Retry-After `"$($m.retryAfterSeconds)`"")
        $sb.Add('  </FilesMatch>')
        if ($m.noindex) {
            $sb.Add('  Header always set X-Robots-Tag "noindex, nofollow" env=REDIRECT_STATUS')
        }
        $sb.Add('</IfModule>')
        $sb.Add('# ===========================================================================')
        $sb.Add('')
    }

    # -------------------------------------------------------------------- assets
    $assetDir = $Config.assets.targetDir.Trim('/')
    $sb.Add('# Legacy asset prefixes kept alive with 301s so cached pages do not 404.')
    foreach ($r in @($Config.assets.legacyRedirects)) {
        $sb.Add("RewriteRule ^$($r.from)(.*)$ /$($r.to)`$1 [R=301,L]")
    }
    $sb.Add('')

    # ------------------------------------------------------- extensionless routes
    $sb.Add('# Extensionless pretty URLs: /services -> /services/index.html')
    $sb.Add('RewriteCond %{REQUEST_FILENAME} !-f')
    $sb.Add('RewriteCond %{REQUEST_FILENAME} !-d')
    $sb.Add('RewriteRule ^(.*)/$ $1/index.html [L]')
    $sb.Add('RewriteCond %{REQUEST_FILENAME} !-f')
    $sb.Add('RewriteCond %{REQUEST_FILENAME} !-d')
    $sb.Add('RewriteRule ^([^.]+)$ $1/index.html [L]')
    $sb.Add('')

    # -------------------------------------------------------------------- caching
    $assetMaxAge = $Config.caching.assetMaxAge
    $sb.Add('# Fingerprinted assets may be cached forever; HTML must stay revalidated.')
    $sb.Add('<IfModule mod_headers.c>')
    $sb.Add('  <FilesMatch "\.(?:css|js|mjs|map|png|jpg|jpeg|gif|ico|svg|webp|avif|woff2?|ttf|eot|mp4|webm|mp3|pdf)$">')
    $sb.Add("    Header set Cache-Control `"public, max-age=$assetMaxAge, immutable`"")
    $sb.Add('  </FilesMatch>')
    $sb.Add('  <FilesMatch "\.(?:html|php)$">')
    $sb.Add("    Header set Cache-Control `"no-cache, must-revalidate`"")
    $sb.Add('  </FilesMatch>')
    $sb.Add('</IfModule>')
    $sb.Add('')
    $sb.Add('<IfModule mod_deflate.c>')
    $sb.Add('  AddOutputFilterByType DEFLATE text/html text/css text/javascript application/javascript application/json image/svg+xml')
    $sb.Add('</IfModule>')
    $sb.Add('')

    return ($sb -join "`n")
}
