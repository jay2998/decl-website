<?php
function deleteAll($path) {
    $path = realpath($path);
    if (!$path || !file_exists($path)) {
        echo "Path not found: $path\n";
        return;
    }
    $it = new RecursiveDirectoryIterator($path, RecursiveDirectoryIterator::SKIP_DOTS);
    foreach (new RecursiveIteratorIterator($it, RecursiveIteratorIterator::CHILD_FIRST) as $file) {
        if ($file->isDir()) {
            rmdir($file->getPathname());
        } else {
            unlink($file->getPathname());
        }
    }
    rmdir($path);
    echo "Deleted: $path\n";
}

deleteAll(__DIR__ . '/media/next');
echo "Done.";
