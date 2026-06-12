<?php
$dir = __DIR__ . '/media/next';
if (!is_dir($dir)) {
    echo "Directory not found: $dir";
    exit;
}
$it = new RecursiveIteratorIterator(new RecursiveDirectoryIterator($dir));
foreach ($it as $f) {
    if ($f->isDir()) {
        chmod($f->getPathname(), 0755);
    } else {
        chmod($f->getPathname(), 0644);
    }
}
echo "Permissions fixed for media/next and all contents.";
