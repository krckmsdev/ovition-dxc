<?php 
/* Child theme generated with WPS Child Theme Generator */        
if ( ! function_exists( 'b7ectg_theme_enqueue_styles' ) ) {            
    add_action( 'wp_enqueue_scripts', 'b7ectg_theme_enqueue_styles' );
    
    function b7ectg_theme_enqueue_styles() {
        wp_enqueue_style( 'parent-style', get_template_directory_uri() . '/style.css' );
        wp_enqueue_style( 'child-style', get_stylesheet_directory_uri() . '/style.css', array( 'parent-style' ) );
    }
}

/* Unregistered Widgets */
if ( ! function_exists( 'b7ectg_unregister_widget' ) ) {
    add_action( 'widgets_init', 'b7ectg_unregister_widget' );
    
    function b7ectg_unregister_widget() {
    
        unregister_widget( 'FluentForm\App\Modules\Widgets\SidebarWidgets' );
        unregister_widget( '\Members\Widget_Login' );
        unregister_widget( '\Members\Widget_Users' );
    }
}
/*
*@Helper
*/
require('inc/helper.php');

add_filter( 'frm_create_cookies', '__return_false' );


function send_order_to_fluent_support($order_id) {
    // Get order details

    // Prepare order details
    $order_data = [
        'title' => 'New Order #' . $order_id,
        'email' => '4lNtM@example.com',
        'name' => 'John Doe',
        'content' => 'New order placed. Order ID: ' . $order_id,
        'priority' => 'normal',
    ];

    // Send data to Bit Integration webhook
    $webhook_url = 'https://dev-fraserhealth.wirelesshelp.com/wp-json/fluent-support/v2/public/incoming_webhook/0649bbfe-c324-4164-ba1b-04f72df9e2b4'; // Replace with your actual webhook URL

    wp_remote_post($webhook_url, [
        'body'    => json_encode($order_data),
        'headers' => ['Content-Type' => 'application/json'],
    ]);
}


///send_order_to_fluent_support(10086); // Replace with the actual order ID
/*
*Security DOM Manipulation issue
*/
function remove_unwanted_assets() {
    // JS example
    wp_dequeue_script('sourcebuster-js');
    wp_deregister_script('sourcebuster-js');

     wp_dequeue_script('wc-order-attribution');
    wp_deregister_script('wc-order-attribution');
	
	  wp_dequeue_script('chart');
    wp_deregister_script('chart');
	
	
}
add_action('wp_enqueue_scripts', 'remove_unwanted_assets', 100);

function redirect_if_not_logged_in() {
    if ( ! is_user_logged_in() && ! is_page('my-account') ) {
        wp_redirect( home_url('/my-account') );
        exit;
    }
}
add_action( 'template_redirect', 'redirect_if_not_logged_in' );

function disable_right_click_script() {
    // Embed the JavaScript directly
    $script = "
        document.addEventListener('contextmenu', function(e) {
            e.preventDefault();
        });
    ";
    wp_add_inline_script('jquery', $script);
}
add_action('wp_enqueue_scripts', 'disable_right_click_script');
function disable_keyboard_shortcuts_script() {
    $script = "
        document.onkeydown = function(e) {
            if (e.keyCode == 123) { return false; } // F12
            if (e.ctrlKey && e.shiftKey && e.keyCode == 'I'.charCodeAt(0)) { return false; } // Ctrl+Shift+I
            if (e.ctrlKey && e.shiftKey && e.keyCode == 'C'.charCodeAt(0)) { return false; } // Ctrl+Shift+C
            if (e.ctrlKey && e.shiftKey && e.keyCode == 'J'.charCodeAt(0)) { return false; } // Ctrl+Shift+J
            if (e.ctrlKey && e.keyCode == 'U'.charCodeAt(0)) { return false; } // Ctrl+U
            if (e.ctrlKey && e.keyCode == 'S'.charCodeAt(0)) { return false; } // Ctrl+S
            if (e.ctrlKey && e.keyCode === 'P'.charCodeAt(0)) {
                e.preventDefault(); // Stop the browser's default action (Print Dialog)
                
                // Optional: Alert the user why printing is disabled
                // alert('Printing is disabled on this page.');
                
                return false;
            }
        };
    ";
    // Using wp_add_inline_script to attach the code to a default handle (like 'jquery')
    wp_add_inline_script('jquery', $script);
}
add_action('wp_enqueue_scripts', 'disable_keyboard_shortcuts_script');

function disable_text_selection_css() {
    $custom_css = '
        body {
            /* Standard CSS to prevent selection */
            -webkit-user-select: none; /* Safari, Chrome */
            -moz-user-select: none;    /* Firefox */
            -ms-user-select: none;     /* IE 10+ */
            user-select: none;         /* Standard */
        }
    ';
    // Enqueue the inline CSS to load on the front-end
    wp_add_inline_style('twenty-twenty-four-style', $custom_css); // Replace 'twenty-twenty-four-style' with your theme's primary style handle
}
add_action('wp_enqueue_scripts', 'disable_text_selection_css');

function disable_copy_shortcuts() {
    $script = "
    
        // Disable Ctrl+C / Cmd+C (Copy Shortcut)
        document.onkeydown = function(e) {
            // Key Code 67 is for the 'C' key
            if (e.ctrlKey && e.keyCode === 'C'.charCodeAt(0)) {
                return false;
            }
            // Add a block for Ctrl+A (Select All) if desired
            if (e.ctrlKey && e.keyCode === 'A'.charCodeAt(0)) {
                return false;
            }
        };
    ";
    
    // Inject the script onto the page
    wp_add_inline_script('jquery', $script);
}
add_action('wp_enqueue_scripts', 'disable_copy_shortcuts');



//favicon change
/**
 * Custom Favicon function to be hooked into wp_head.
 */
function my_custom_favicon() {
    // Use get_stylesheet_directory_uri() for child theme safety
    $favicon_path = get_stylesheet_directory_uri() . '/images/favicon.png';

    echo '<link rel="shortcut icon" href="' . esc_url( $favicon_path ) . '" type="image/x-icon" />';

}

// Attach the function to wp_head for the front-end
add_action( 'wp_head', 'my_custom_favicon' );

// Attach the function to admin_head for the WordPress admin area
add_action( 'admin_head', 'my_custom_favicon' );

// Attach the function to login_head for the login screen
add_action( 'login_head', 'my_custom_favicon' );