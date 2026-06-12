<?php
function chmod_r($path) {
    $it = new RecursiveIteratorIterator(new RecursiveDirectoryIterator($path, RecursiveDirectoryIterator::SKIP_DOTS));
    foreach ($it as $file) {
        $perms = $file->isDir() ? 0755 : 0644;
        if (fileperms($file->getPathname()) != $perms) {
            @chmod($file->getPathname(), $perms);
        }
    }
}
chmod_r(__DIR__);
echo "Permissions fixed on all files in " . __DIR__;
