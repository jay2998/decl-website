<?php
function extractZip($zipFile, $targetDir) {
    if (!file_exists($zipFile)) {
        die("File not found: $zipFile");
    }
    $zip = new ZipArchive();
    if ($zip->open($zipFile) !== TRUE) {
        die("Failed to open: $zipFile");
    }
    $count = 0;
    for ($i = 0; $i < $zip->numFiles; $i++) {
        $entry = $zip->getNameIndex($i);
        $normalized = str_replace('\\', '/', $entry);
        $destPath = $targetDir . '/' . $normalized;
        if (substr($entry, -1) === '/' || substr($normalized, -1) === '/') {
            if (!is_dir($destPath)) {
                mkdir($destPath, 0755, true);
            }
        } else {
            $destDir = dirname($destPath);
            if (!is_dir($destDir)) {
                mkdir($destDir, 0755, true);
            }
            $content = $zip->getFromIndex($i);
            if ($content !== false) {
                file_put_contents($destPath, $content);
                $count++;
            }
        }
    }
    $zip->close();
    return $count;
}

$files = ['deploy.zip', 'next.zip'];
$total = 0;
foreach ($files as $f) {
    $path = __DIR__ . '/' . $f;
    if (file_exists($path)) {
        $n = extractZip($path, __DIR__);
        echo "Extracted $n files from $f\n";
        $total += $n;
        unlink($path);
    }
}
unlink(__FILE__);
echo "Done. $total files extracted.";
