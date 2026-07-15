<div class="new-device-popup custom-modal-main" >
        <div class="custom-modal-inner">        
        <div class="close-btn">X</div>
            <div class="custom-modal-wrap">
                <div class="pop-up-content-wrap">
                  


                </div>
            </div>  
        </div>  
        <div class="bg-overlay"></div>
</div>



<div class="accountServices">
	<h2>Account Services</h2>
	<ul>
		<?php 

		$current_user = wp_get_current_user();
		$user_name = $current_user->display_name;
		// Get the user's first name, last name, and email
		$first_name = $current_user->first_name;
		$last_name = $current_user->last_name;
		 $email = $current_user->user_email;

		$newDevice = get_field('new_device');
		$upgrade_existing_device = get_field('upgrade_existing_device');
		$newDevice = $newDevice?$newDevice:"#";
		$upgrade_existing_device = $upgrade_existing_device?$upgrade_existing_device:"#";

		$new_device_cat="/product-category/employee/employee_new_device/";
		$upgrade_device_cat="/product-category/employee/employee_upgrade_device/telus_upgrade_device-employee_upgrade_device";
		$port_to_car_cat="/product/change-carriers";
		$accessories_link="/product/accessories";
		
			?>
			<li>
				<div class="edgtf-iwt clearfix edgtf-iwt-icon-top edgtf-iwt-icon-medium edgtf-iwt-center edgtf-iwt-underline">
				<div class="edgtf-iwt-icon">
				<a itemprop="url" href="/employee-eligibility-lookup/" target="_self">
				<span class="edgtf-icon-shortcode edgtf-normal" data-color="#0b233f">
				<i class="edgtf-icon-et-line icon-search edgtf-icon-element" style="color: #0b233f;font-size:35px"></i>
				</span>
				</a>
				</div>
				<div class="edgtf-iwt-line" style="background-color: #666666"></div>
				<div class="edgtf-iwt-content" style="padding-top: 7px;line-height: 19px;">
				<p class="edgtf-iwt-title" style="margin-top: 17px">
				<a itemprop="url" href="/employee-eligibility-lookup/" target="_self">
				<span class="edgtf-iwt-title-text">Lookup Employee </span><span class="edgtf-iwt-title-text"> My Subscription Information</span>
				</a>
				</p>
				</div>
				</div>
			</li>
			

			<li>
				<div class="edgtf-iwt clearfix edgtf-iwt-icon-top edgtf-iwt-icon-medium edgtf-iwt-center edgtf-iwt-underline">
				<div class="edgtf-iwt-icon">

				<a itemprop="url" href="/new-mobile-subscription/" target="_self">

				
				<span class="edgtf-icon-shortcode edgtf-normal" data-color="#0b233f">
				<i class="edgtf-icon-et-line icon-phone edgtf-icon-element" style="color: #0b233f;font-size:35px"></i>
				</span>
				</a>
				</div>
				<div class="edgtf-iwt-line" style="background-color: #666666"></div>
				<div class="edgtf-iwt-content" style="padding-top: 7px;line-height: 19px;">
				<p class="edgtf-iwt-title" style="margin-top: 17px">
				<a itemprop="url" href="/new-mobile-subscription/" target="_self">
				<span class="edgtf-iwt-title-text">New mobile</span><span class="edgtf-iwt-title-text">subscription</span>
				</a>
				</p>
				</div>
				</div>
			</li>


            <li>
                <div class="edgtf-iwt clearfix edgtf-iwt-icon-top edgtf-iwt-icon-medium edgtf-iwt-center edgtf-iwt-underline">
                <div class="edgtf-iwt-icon">
                <a itemprop="url" href="/activate-device/">
                <span class="edgtf-icon-shortcode edgtf-normal" data-color="#0b233f">
                    <i class="edgtf-icon-et-line icon-rss edgtf-icon-element" style="color: #0b233f;font-size:35px"></i>
                </span>
                </a>
                </div>
                <div class="edgtf-iwt-line" style="background-color: #666666"></div>
                <div class="edgtf-iwt-content" style="padding-top: 7px;line-height: 19px;">
                <p class="edgtf-iwt-title" style="margin-top: 17px">
                <a itemprop="url" href="/activate-device/" >
                <span class="edgtf-iwt-title-text">Replace existing SIM</span>
                </a>
                </p>
                </div>
                </div>
            </li>
		
			<li>
				<div class="edgtf-iwt clearfix edgtf-iwt-icon-top edgtf-iwt-icon-medium edgtf-iwt-center edgtf-iwt-underline">
				<div class="edgtf-iwt-icon">
				<a itemprop="url" href="/international-business-travel-request/" target="_self"> 
				
				<span class="edgtf-icon-shortcode edgtf-normal" data-color="#0b233f">
				<i class="edgtf-icon-et-line icon-global edgtf-icon-element" style="color: #0b233f;font-size:35px"></i>
				</span>
				</a>
				</div>
				<div class="edgtf-iwt-line" style="background-color: #666666"></div>
				<div class="edgtf-iwt-content" style="padding-top: 7px;line-height: 19px;">
				<p class="edgtf-iwt-title" style="margin-top: 17px">
				
				<a itemprop="url" href="/international-business-travel-request/" target="_self">
				<span class="edgtf-iwt-title-text">International business travel request</span>
				</a>
				</p>
				</div>
				</div>
			</li>

            <li>
                <div class="edgtf-iwt clearfix edgtf-iwt-icon-top edgtf-iwt-icon-medium edgtf-iwt-center edgtf-iwt-underline">
                <div class="edgtf-iwt-icon">
                <a itemprop="url" href="/change-number/" target="_self">
                <span class="edgtf-icon-shortcode edgtf-normal" data-color="#0b233f">
                <i class="edgtf-icon-et-line icon-adjustments edgtf-icon-element" style="color: #0b233f;font-size:35px"></i>
                </span>
                </a>
                </div>
                <div class="edgtf-iwt-line" style="background-color: #666666"></div>
                <div class="edgtf-iwt-content" style="padding-top: 7px;line-height: 19px;">
                <p class="edgtf-iwt-title" style="margin-top: 17px">
                <a itemprop="url" href="/change-number/" target="_self">
                <span class="edgtf-iwt-title-text">Change mobile subscription owner</span>
                </a>
                </p>
                </div>
                </div>
            </li>


            <li>
                <div class="edgtf-iwt clearfix edgtf-iwt-icon-top edgtf-iwt-icon-medium edgtf-iwt-center edgtf-iwt-underline">
                <div class="edgtf-iwt-icon">
                <a itemprop="url" href="/transfer-to-corporate/">
                
                <span class="edgtf-icon-shortcode edgtf-normal" data-color="#0b233f">
                    <i class="edgtf-icon-et-line icon-briefcase edgtf-icon-element" style="color: #0b233f;font-size:35px"></i>
                </span>
                </a>
                </div>
                <div class="edgtf-iwt-line" style="background-color: #666666"></div>
                <div class="edgtf-iwt-content" style="padding-top: 7px;line-height: 19px;">
                <p class="edgtf-iwt-title" style="margin-top: 17px">
                <a itemprop="url" href="/transfer-to-corporate/" >
                
                <span class="edgtf-iwt-title-text">
    Transfer your personal number to DXC</span>
                </a>
                </p>
                </div>
                </div>
            </li>
            
            <li>
                <div class="edgtf-iwt clearfix edgtf-iwt-icon-top edgtf-iwt-icon-medium edgtf-iwt-center edgtf-iwt-underline">
                <div class="edgtf-iwt-icon">
                <a itemprop="url" href="/transfer-to-personal/">
                <span class="edgtf-icon-shortcode edgtf-normal" data-color="#0b233f">
                    <i class="edgtf-icon-et-line icon-profile-male edgtf-icon-element" style="color: #0b233f;font-size:35px"></i>
                </span>
                </a>
                </div>
                <div class="edgtf-iwt-line" style="background-color: #666666"></div>
                <div class="edgtf-iwt-content" style="padding-top: 7px;line-height: 19px;">
                <p class="edgtf-iwt-title" style="margin-top: 17px">
                <a itemprop="url" href="/transfer-to-personal/">
                <span class="edgtf-iwt-title-text">Transfer your DXC mobile
    subscription to personal account</span>
                </a>
                </p>
                </div>
                </div>
            </li>

            <li>
                <div class="edgtf-iwt clearfix edgtf-iwt-icon-top edgtf-iwt-icon-medium edgtf-iwt-center edgtf-iwt-underline">
                <div class="edgtf-iwt-icon">
                <a itemprop="url" href="/switch-device" target="_self">
                <span class="edgtf-icon-shortcode edgtf-normal" data-color="#0b233f">
                    <i class="edgtf-icon-et-line icon-linegraph edgtf-icon-element" style="color: #0b233f;font-size:35px"></i>
                </span>
                </a>
                </div>
                <div class="edgtf-iwt-line" style="background-color: #666666"></div>
                <div class="edgtf-iwt-content" style="padding-top: 7px;line-height: 19px;">
                <p class="edgtf-iwt-title" style="margin-top: 17px">
                <a itemprop="url" href="/switch-device" target="_self">
                <span class="edgtf-iwt-title-text">Increase Data for your</span><span class="edgtf-iwt-title-text">current mobile subscription</span>
                </a>
                </p>
                </div>
                </div>
            </li>

            <li>
                <div class="edgtf-iwt clearfix edgtf-iwt-icon-top edgtf-iwt-icon-medium edgtf-iwt-center edgtf-iwt-underline">
                <div class="edgtf-iwt-icon">
                <a itemprop="url" href="/cancel-contract/">
                <span class="edgtf-icon-shortcode edgtf-normal" data-color="#0b233f">
                    <i class="edgtf-icon-et-line icon-caution edgtf-icon-element" style="color: #0b233f;font-size:35px"></i>
                </span>
                </a>
                </div>
                <div class="edgtf-iwt-line" style="background-color: #666666"></div>
                <div class="edgtf-iwt-content" style="padding-top: 7px;line-height: 19px;">
                <p class="edgtf-iwt-title" style="margin-top: 17px">
                <a itemprop="url" href="/cancel-contract/">
                <span class="edgtf-iwt-title-text">Cancel a mobile subscription</span>
                </a>
                </p>
                </div>
                </div>
            </li>

            <li>
                <div class="edgtf-iwt clearfix edgtf-iwt-icon-top edgtf-iwt-icon-medium edgtf-iwt-center edgtf-iwt-underline">
                <div class="edgtf-iwt-icon">
                <a itemprop="url" href="/reassign-device/" target="_self">
                <span class="edgtf-icon-shortcode edgtf-normal" data-color="#0b233f">
                    <i class="edgtf-icon-et-line icon-tools-2 edgtf-icon-element" style="color: #0b233f;font-size:35px"></i>
                </span>
                </a>
                </div>
                <div class="edgtf-iwt-line" style="background-color: #666666"></div>
                <div class="edgtf-iwt-content" style="padding-top: 7px;line-height: 19px;">
                <p class="edgtf-iwt-title" style="margin-top: 17px">
                <a itemprop="url" href="/reassign-device/" target="_self">
                <span class="edgtf-iwt-title-text">Existing mobile subscription not working</span>
                </a>
                </p>
                </div>
                </div>
            </li>
		

            <li>
                <div class="edgtf-iwt clearfix edgtf-iwt-icon-top edgtf-iwt-icon-medium edgtf-iwt-center edgtf-iwt-underline">
                <div class="edgtf-iwt-icon">
                <a itemprop="url" href="/unsuspend-line/" target="_self">
                <span class="edgtf-icon-shortcode edgtf-normal" data-color="#0b233f">
                <i class="edgtf-icon-et-line icon-refresh edgtf-icon-element" style="color: #0b233f;font-size:35px"></i>
                </span>
                </a>
                </div>
                <div class="edgtf-iwt-line" style="background-color: #666666"></div>
                <div class="edgtf-iwt-content" style="padding-top: 7px;line-height: 19px;">
                <p class="edgtf-iwt-title" style="margin-top: 17px">
                <a itemprop="url" href="/unsuspend-line/" target="_self">
                <span class="edgtf-iwt-title-text">Reinstate mobile services</span>
                </a>
                </p>
                </div>
                </div>
            </li>


            <li>
                <div class="edgtf-iwt clearfix edgtf-iwt-icon-top edgtf-iwt-icon-medium edgtf-iwt-center edgtf-iwt-underline">
                <div class="edgtf-iwt-icon reporting" >
                <a href="#" >
                <span class="edgtf-icon-shortcode edgtf-normal" data-color="#0b233f">
                    <i class="edgtf-icon-et-line icon-wallet edgtf-icon-element" style="color: #0b233f;font-size:35px"></i>
                </span>
                </a>
                </div>
                <div class="edgtf-iwt-line" style="background-color: #666666"></div>
                <div class="edgtf-iwt-content reporting" style="padding-top: 7px;line-height: 19px;">
                <p class="edgtf-iwt-title" style="margin-top: 17px">
                <a href="#">
                <span class="edgtf-iwt-title-text">Billing</span>
                </a>
                </p>
                </div>
                </div>
            </li>
		<?php
		    include_once( ABSPATH . 'wp-admin/includes/plugin.php' );
			if ( is_plugin_active( 'audit-survey/ads.php' ) ) {
				echo do_shortcode('[ads_list_icons]');
			}
		?>
		
		

			

	
	</ul>	
	</div>
	<div class="clearfix"></div>
	<?php echo do_shortcode('[toggle_survey_tool]');?>