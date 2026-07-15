<?php 
add_action('woocommerce_before_add_to_cart_button','information_form',10);
function information_form(){
    global $product;
    $sku = $product->get_sku();

    if (strpos(strtolower($sku), 'new') !== false) {
        new_device();
    }elseif(strpos(strtolower($sku), 'upgrade') !== false) {
		  upgrade_device();
       //include("upgrade/upgrade.php"); 
    }elseif($product->get_sku() == 'accessories'){
      accessories_device();
    }elseif(strpos(strtolower($sku), 'personal') !== false) {
		  transfer_to_corporate(); 
    }else{
      $device_owner_information_section = get_field('device_owner_information_section')[0];
      if($device_owner_information_section == 'yes'){
        /*
          *New Setup
          */
          if (file_exists(get_stylesheet_directory().'/inc/products/product-section-hooks.php')) {
            require('product-section-hooks.php');
			      add_action('product_sections','port_device_owner_information_section',10);
            do_action('product_sections');
          }
      }
    }
   
}
function add_body_classes($classes) {
 	$sku = get_post_meta(get_the_ID(),'_sku',true);

    if (strpos(strtolower($sku), 'new') !== false) {
      $classes[] = 'newdevice'; // Replace with your desired class
    }elseif(strpos(strtolower($sku), 'upgrade') !== false) {
      $classes[] = 'upgradedevice';
    }elseif(strpos(strtolower($sku), 'accessories') !== false) {
      $classes[] = 'accessories';
    }
    // elseif(strpos(strtolower($sku), 'transfer-line-to-corp') !== false) {
    //   $classes[] = 'transfertocorporate';
    // } 
    elseif(strpos(strtolower($sku), 'personal') !== false) {
      $classes[] = 'transfertocorporate';
    }
    else{
      $url_path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
      $last_param = basename($url_path);
      if($last_param == 'change-carriers'){
        $classes[] = 'change-carriers';
      }

    }
 
  return $classes;
}
add_filter('body_class', 'add_body_classes');
?>