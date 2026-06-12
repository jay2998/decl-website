<?php
// Remove empty media/next directory
$nextDir = __DIR__ . '/media/next';
if (is_dir($nextDir)) {
    if (count(scandir($nextDir)) == 2) {
        if (rmdir($nextDir)) {
            echo "Removed empty directory: media/next\n";
        } else {
            echo "Failed to remove media/next\n";
        }
    } else {
        echo "media/next is not empty, use delete_next.php first\n";
    }
} else {
    echo "media/next does not exist\n";
}

// Ensure media/ has correct permissions
$mediaDir = __DIR__ . '/media';
if (is_dir($mediaDir)) {
    chmod($mediaDir, 0755);
    echo "Fixed media/ permissions to 755\n";
}

echo "\nDone. The old build is fully cleaned.\n";
echo "Now rebuild and redeploy from your local machine.\n";
