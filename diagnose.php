<?php
echo "=== PHP User ===\n";
echo "User: " . (function_exists('exec') ? exec('whoami') : 'N/A') . "\n";
echo "UID: " . (function_exists('posix_getuid') ? posix_getuid() : 'N/A') . "\n\n";

$dirs = [
    __DIR__ . '/media',
    __DIR__ . '/media/next',
    __DIR__ . '/media/next/static',
    __DIR__ . '/media/next/static/css',
    __DIR__ . '/media/next/static/chunks',
];

foreach ($dirs as $d) {
    if (file_exists($d)) {
        echo "EXISTS: $d\n";
        echo "  Perms: " . substr(sprintf('%o', fileperms($d)), -4) . "\n";
        echo "  Owner: " . fileowner($d) . "\n";
        echo "  Readable: " . (is_readable($d) ? 'YES' : 'NO') . "\n";
    } else {
        echo "MISSING: $d\n";
    }
}

echo "\n=== Sample CSS file ===\n";
$css = __DIR__ . '/media/next/static/css';
if (is_dir($css)) {
    $files = glob($css . '/*.css');
    if ($files) {
        $f = $files[0];
        echo basename($f) . "\n";
        echo "  Perms: " . substr(sprintf('%o', fileperms($f)), -4) . "\n";
        echo "  Owner: " . fileowner($f) . "\n";
        echo "  Readable: " . (is_readable($f) ? 'YES' : 'NO') . "\n";
    } else {
        echo "No CSS files found.\n";
    }
}

echo "\n=== Try chmod on CSS ===\n";
if (isset($f) && file_exists($f)) {
    if (chmod($f, 0644)) {
        echo "chmod 644 SUCCESS\n";
    } else {
        echo "chmod 644 FAILED\n";
    }
    echo "  Perms now: " . substr(sprintf('%o', fileperms($f)), -4) . "\n";
    echo "  Readable now: " . (is_readable($f) ? 'YES' : 'NO') . "\n";
}
