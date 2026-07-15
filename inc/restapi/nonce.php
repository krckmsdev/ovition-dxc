<?php
// Create a nonce with custom expiration time
function create_custom_nonce($action, $expire_seconds = 3600) {
    $nonce = wp_create_nonce($action);

    // Save the nonce expiration time in a transient
    set_transient('nonce_expiry_' . $nonce, time() + $expire_seconds, $expire_seconds);

    return $nonce;
}

// Verify the nonce with a custom expiration time
function verify_custom_nonce($nonce, $action, $expire_seconds = 3600) {
    // Check if the transient for this nonce exists
    $expiry_time = get_transient('nonce_expiry_' . $nonce);

    if (!$expiry_time) {
        return false; // Nonce has expired or does not exist
    }

    // Check if the nonce has expired
    if (time() > $expiry_time) {
        delete_transient('nonce_expiry_' . $nonce); // Remove expired nonce transient
        return false; // Nonce has expired
    }

    // Verify the nonce action
    return wp_verify_nonce($nonce, $action);
}
