<?php
add_filter('frm_setup_new_fields_vars', 'populate_formidable_field_from_db', 10, 2);
function populate_formidable_field_from_db($field_options, $field)
{

    $current_user = wp_get_current_user();
    $uemail = $current_user->user_email;
    //$result = lookup_api(['EmailAddress' => $uemail]);
    $data = ['EmailAddress' => $uemail, 'PhoneNumber' => '', 'IsPhonenumber' => '0'];

    static $api_response = null;
    if ($api_response === null) {
        
         //$api_response = formGetData($data);
        if($field_options['form_id'] == 16 || $field_options['form_id'] == 13 || $field_options['form_id'] == 12 ){
           $api_response = formGetNewData($data);
        }
        else{
            $api_response = formGetData($data);
        }   

        if (is_wp_error($api_response)) {
            return $api_response;
        }
        // echo '<pre>';
        //       print_r($api_response);
        //      echo '</pre>';
    }

    $service_types = explode(',', $api_response['data']['ServiceType']);
	$SubscriptionType = explode(',', $api_response['data']['SubscriptionType']);
    $SubscriptionNumber = explode(',', $api_response['data']['SubscriptionNumber']);
    $WirelessCarrier = explode(',', $api_response['data']['WirelessCarrier']);
    $DeviceModel = explode(',', $api_response['data']['DeviceModel']);
    $CarrierStatus = explode(',', $api_response['data']['CarrierStatus']);
    $BillableCostCentre = isset($api_response['data']['BillableCostCentre']) ? explode(',', $api_response['data']['BillableCostCentre']) : '';
    $LOSCostCentre = explode(',', $api_response['data']['LOSCostCentre']);
    $ContractExpirationDate = explode(',', $api_response['data']['ContractExpirationDate']);
    $Segmentation = explode(',', $api_response['data']['Segmentation']);
	$EEcompany = explode(',', $api_response['data']['EECompany']);
	//$SubCountry = explode(',',$api_response['data']['SubscriptionCountry']);
    if($field_options['form_id'] == 16 || $field_options['form_id'] == 13 || $field_options['form_id'] == 12 ){
         $SubCountry = explode(',',$api_response['data']['Country']);
     }   
     else
     {          
         $SubCountry = explode(',',$api_response['data']['SubscriptionCountry']);
     }
	

    
    /*
     *
     */
    $clean_service_types = array_filter(array_map('trim', $service_types), function ($value, $key) {
        return $value !== "" && trim($key) !== "";
    }, ARRAY_FILTER_USE_BOTH);

    $service_type_fst_index = array_keys($clean_service_types)[0];

    $result = $api_response['data'];
    // print "<pre>";
    // print_r($result);   
    // print "</pre>";

    if ($field->form_id == 3) {
        //Fname
        if ($field->id == 22) {

            $field_options['value'] = $result['FirstName'];
            //$field_options['value'] = $result['data']['FirstName'];
        }
        //Lname
        if ($field->id == 23) {

            $field_options['value'] = $result['LastName'];
        }

        // Manager Details
        if ($field->id == 495) {

            $field_options['value'] = $result['ManagerFirstName'];

        }
        if ($field->id == 496) {

            $field_options['value'] = $result['ManagerLastName'];
        }
        if ($field->id == 497) {

            $field_options['value'] = $result['ManagerEmailId'];
        }


        //CostCenter
        if ($field->id == 292) {

            $field_options['value'] = $result['CostCentre'];
        }
        //Billable CostCenter
        if ($field->id == 293) {
            $field_options['type'] = "select";
            $field_options['options'] = []; // Initialize options array

            // Add the search placeholder option
            $field_options['options'][] = [
                'value' => '',
                'label' => '',
                'disabled' => true,  // Make it unselectable after choosing
                'selected' => true   // Set it as the default option
            ];


        }
        //Cost Center
        if ($field->id == 45) {

            //$field_options['options'] = array('option1','option2');
            $field_options['options'] = !empty($result['BillableCostCentre']) ? array_unique(explode(',', $result['BillableCostCentre'])) : [];

            //$field_options['options'] = $result['CostCentre'];
        }
        //Carrier
        if ($field->id == 38) {
            $field_options['value'] = $WirelessCarrier[$service_type_fst_index];
        }
        //Wireless Mobile No
        if ($field->id == 37) {
            $field_options['type'] = 'select';
            // $field_options['options'] = array('option1','option2');
            $field_options['options'] = array_unique($SubscriptionNumber);
            $field_options['default_value'] = $field_options['options'][$service_type_fst_index];
        }

        //Device Model
        if ($field->id == 247) {
            $field_options['value'] = $DeviceModel[$service_type_fst_index];
        }
        //Subscription Status
        if ($field->id == 248) {

            $field_options['value'] = $CarrierStatus[$service_type_fst_index];
        }

        if ($field->id == 285) { // added by apu
            // Keep only the required keys
            $filteredData = array_intersect_key($result, array_flip(['DeviceModel', 'CarrierStatus', 'WirelessCarrier', 'ContractExpirationDate', 'LOSCostCentre']));
            $field_options['value'] = json_encode($filteredData); // complete result in json
        }


    }
    if ($field->form_id == 17) {
        //Fname
        if ($field->id == 335) {

            $field_options['value'] = $result['FirstName'];
            //$field_options['value'] = $result['data']['FirstName'];
        }
        //Lname
        if ($field->id == 336) {

            $field_options['value'] = $result['LastName'];
        }
        //CostCenter
        if ($field->id == 341) {

            $field_options['value'] = $result['CostCentre'];
        }
    }

     if ($field->form_id == 9) {
        //Carrier
        if ($field->id == 991) {

            $field_options['value'] = isset($WirelessCarrier[0]) ? $WirelessCarrier[0] : 'Not Available';
           
        }
        
    }

    if ($field->form_id == 20) {
        //CostCenter
        if ($field->id == 574) {

            $field_options['value'] = $result['CostCentre'];
        }

        if ($field->id == 590) { // added by apu
            // Keep only the required keys
            $filteredData = array_intersect_key($result, array_flip(['DeviceModel', 'CarrierStatus', 'WirelessCarrier', 'ContractExpirationDate', 'LOSCostCentre', 'Segmentation']));
            $field_options['value'] = json_encode($filteredData); // complete result in json
        }

    }

    if ($field->form_id == 23) {
        //CostCenter
        if ($field->id == 682) {

            $field_options['value'] = $result['CostCentre'];
        }
    }

    if ($field->form_id == 21) {
        //CostCenter
        if ($field->id == 629) {

            $field_options['value'] = $result['CostCentre'];
        }

        //Carrier
        if ($field->id == 720) {
            $field_options['value'] = $WirelessCarrier[$service_type_fst_index];
        }
        //Wireless Mobile No
        if ($field->id == 723) {
            $field_options['type'] = 'select';
            // $field_options['options'] = array('option1','option2');
            $field_options['options'] = array_unique($SubscriptionNumber);
            $field_options['default_value'] = $field_options['options'][$service_type_fst_index];
        }

        //Upgrade Eligible Date
        if ($field->id == 721) {
            $field_options['value'] = convert_datetime_to_date($ContractExpirationDate[$service_type_fst_index]);
        }

        //Eligible to Upgrade
        if ($field->id == 722) {
            $field_options['value'] = checkEligibility($ContractExpirationDate[$service_type_fst_index]);
        }

        if ($field->id == 641) { // added by apu
            // Keep only the required keys
            $filteredData = array_intersect_key($result, array_flip(['DeviceModel', 'CarrierStatus', 'WirelessCarrier', 'ContractExpirationDate', 'LOSCostCentre']));
            $field_options['value'] = json_encode($filteredData); // complete result in json
        }

    }

    if ($field->form_id == 6) {

        //First Name
        if ($field->id == 85) {
            $field_options['value'] = $result['FirstName'];
        }
        //Last Name
        if ($field->id == 86) {
            $field_options['value'] = $result['LastName'];
        }
        if ($field->id == 1066) {
            $field_options['value'] = $result['EmailAddress'];
        }
        //CostCenter
        if ($field->id == 731) {

            $field_options['type'] = 'select';
            // $field_options['options'] = array('option1','option2');
            $field_options['options'] = array_unique($SubscriptionNumber);
            $field_options['default_value'] = $field_options['options'][$service_type_fst_index];
        }

        //Device Model
        if ($field->id == 397) {
            $field_options['value'] = $DeviceModel[$service_type_fst_index];
        }

        //Device Model
        if ($field->id == 92) {
            $field_options['value'] = convert_datetime_to_date($ContractExpirationDate[$service_type_fst_index]);
        }

        if ($field->id == 313) { // added by apu
            // Keep only the required keys
            $filteredData = array_intersect_key($result, array_flip(['DeviceModel', 'CarrierStatus', 'WirelessCarrier', 'ContractExpirationDate', 'LOSCostCentre']));
            $field_options['value'] = json_encode($filteredData); // complete result in json
        }
    }

    include('formidable/forms.php');
    return $field_options;
}

add_filter('frm_field_div_classes', 'remove_mobile_device_as_per_segment', 10, 2);

function remove_mobile_device_as_per_segment($classes, $field)
{
    $current_user = wp_get_current_user();
    $uemail = $current_user->user_email;
    //$result = lookup_api(['EmailAddress' => $uemail]);
    $data = ['EmailAddress' => $uemail, 'PhoneNumber' => '', 'IsPhonenumber' => '0'];

    static $api_response = null;

    if ($api_response === null) {
        $api_response = formGetData($data);

        if (is_wp_error($api_response)) {
            return $api_response;
        }
    }

    $result = $api_response['data'];

    // create_service_now_log('Segment: ' . $result['Segmentation']);

    if ($field['form_id'] == 20) {

        if (isset($result['Segmentation'])) {

            // Check if the segment is 'end users' and add the class
            if ($result['Segmentation'] == 'end users') {

                if ($field['id'] == 614) {
                    $classes .= ' hide-on-load'; // Add your desired CSS class here
                }

                if ($field['id'] == 707) {
                    $classes .= ' hide-on-load'; // Add your desired CSS class here 
                }
            } elseif ($result['Segmentation'] == 'end users - voice only') {

                if ($field['id'] == 614) {
                    $classes .= ' hide-on-load'; // Add your desired CSS class here
                }  

                if ($field['id'] == 706) {
                    $classes .= ' hide-on-load'; // Add your desired CSS class here 
                }   
            } elseif ($result['Segmentation'] == 'telecom admin') {

                if ($field['id'] == 706) {
                    $classes .= ' hide-on-load'; // Add your desired CSS class here
                }  

                if ($field['id'] == 707) {
                    $classes .= ' hide-on-load'; // Add your desired CSS class here 
                }   
            }

        }
    }

    if ($field['form_id'] == 21) {

        if (isset($result['Segmentation'])) {
            
            // Check if the segment is 'end users' and add the class
            if ($result['Segmentation'] == 'end users') {

                if ($field['id'] == 636) {
                    $classes .= ' hide-on-load'; // Add your desired CSS class here
                }

                if ($field['id'] == 711) {
                    $classes .= ' hide-on-load'; // Add your desired CSS class here 
                }
            } elseif ($result['Segmentation'] == 'end users - voice only') {

                if ($field['id'] == 636) {
                    $classes .= ' hide-on-load'; // Add your desired CSS class here
                }  

                if ($field['id'] == 712) {
                    $classes .= ' hide-on-load'; // Add your desired CSS class here 
                }   
            } elseif ($result['Segmentation'] == 'telecom admin') {

                if ($field['id'] == 712) {
                    $classes .= ' hide-on-load'; // Add your desired CSS class here
                }  

                if ($field['id'] == 711) {
                    $classes .= ' hide-on-load'; // Add your desired CSS class here 
                }   
            }

        }
    }

    if ($field['form_id'] == 23) {

        if (isset($result['Segmentation'])) {
            
            // Check if the segment is 'end users' and add the class
            if ($result['Segmentation'] == 'end users') {

                if ($field['id'] == 689) {
                    $classes .= ' hide-on-load'; // Add your desired CSS class here
                }

                if ($field['id'] == 714) {
                    $classes .= ' hide-on-load'; // Add your desired CSS class here 
                }
            } elseif ($result['Segmentation'] == 'end users - voice only') {

                if ($field['id'] == 689) {
                    $classes .= ' hide-on-load'; // Add your desired CSS class here
                }  

                if ($field['id'] == 715) {
                    $classes .= ' hide-on-load'; // Add your desired CSS class here 
                }   
            } elseif ($result['Segmentation'] == 'telecom admin') {

                if ($field['id'] == 715) {
                    $classes .= ' hide-on-load'; // Add your desired CSS class here
                }  

                if ($field['id'] == 714) {
                    $classes .= ' hide-on-load'; // Add your desired CSS class here 
                }   
            }

        }
    }

    return $classes;
}

//add_action( 'frm_after_create_entry', 'handle_form_submission', 10, 2 );
function handle_form_submission($entry_id, $form_id)
{
    // Process the data
    if ($form_id == 13) {
        $entry = FrmEntry::getOne($entry_id, true);
        $email = isset($entry->metas[178]) ? $entry->metas[178] : 'Not working';

        global $wpdb;
        /* $sql = "
             Select wft.* from wp_fs_persons  as wfp

             inner join wp_fs_tickets as wft on (wfp.id = wft.customer_id)

             where wfp.email LIKE '$email'

             order by wft.id desc

             limit 0,1
             ";*/
        $sql = "Select * from wp_fs_tickets as wft
    order by wft.id desc 
    limit 0,1";
        $results = $wpdb->get_results($sql, ARRAY_A);
        if (!empty($results)) {
            // Access the 'id' from the first row
            $id = $results[0]['id'];
            create_service_now_log('****');
            create_service_now_log('frm_after_create_entry ' . $id);
            // $field_value = FrmField::get_value( '178', $entry_id ); 
            $new_post = array(
                // 'post_title' => $email . 'test --ID:' . $ticket_ID,
                'post_content' => json_encode($results),
                'post_status' => 'publish',  // Set to 'draft' if you don’t want to publish immediately
                'post_author' => 1,          // Change to the user ID of the author
                'post_category' => array(1),    // Category ID
                'post_type' => 'post',      // Can be 'post' or a custom post type
            );

            // Insert the post into the database
            // $post_id = wp_insert_post($new_post);
        } else {
            echo "No results found.";
        }

        //create_service_now_log('Formidibale Form Fluent Ticket - '. $ticket_ID);
    }

}

add_action('frm_success_action', 'handle_form_success', 30, 5);

function handle_form_success($conf_method, $form, $form_options, $entry_id, $extra_args)
{
    global $wpdb;

    $sql = "Select * from wp_fs_tickets as wft
    order by wft.id desc 
    limit 0,1";

    $results = $wpdb->get_results($sql, ARRAY_A);

    if (!empty($results)) {
        // Access the 'id' from the first row
        $id = $results[0]['id'];
        $ticket_ID = (int) $id;
    }

    $sqlEntry = "Select wft.id as ticket_id,wfm.key, wfm.value from wp_fs_tickets as wft 
    inner join wp_fs_meta as wfm on (wfm.object_id = wft.id) 
    where wft.id = $ticket_ID";

    $ticketResult = $wpdb->get_results($sqlEntry, ARRAY_A);

    $data["insert"]["import_set_run"] = '';
    $data["insert"]["template_import_log"] = '';
    $data["insert"]["u_company"] = 'dxc';
    $data["insert"]["u_order_number"] = 'fs-' . $ticket_ID;

    create_service_now_log('------Ticket Result: ' . json_encode($ticketResult));

    $recepientName = $recepientEmail = $managerName = $secondaryName = $secondaryManagerName = $shippingName = '';

    $mappingFields = array(
        'cf_form_title' => 'u_service_request_type',
        'cf_employee_email' => 'u_employee_email',
        'cf_first_name' => 'u_employee_first_name',
        'cf_last_name' => 'u_employee_last_name',
        'cf_group' => 'u_group',
        'cf_los_cost_centre' => 'u_cost_center',
        'cf_billable_cost_cen' => 'u_billable_cost_center',
        'cf_area_code_request' => 'u_area_code_requested',
        'cf_postal_code' => 'u_postal_code',
        'cf_wireless_carrier' => 'u_wireless_carrier',
        'cf_device_type' => 'u_device_type',
        'cf_do_you_need_a_sim' => 'u_sim_needed',
        'cf_esim_sim' => 'u_sim_type',
        'cf_sim_card_type' => 'u_sim_type',
        'cf_sim_needed' => 'u_sim_type',
        'cf_imei' => 'u_imei',
        'cf_physical_imei' => 'u_imei',
        'cf_eid' => 'u_eid',
        'cf_sim_iccid_esim' => 'u_eid',
        'cf_imei1' => 'u_imei1',
        'cf_imei2' => 'u_imei2',
        'cf_sim_card_number' => 'u_physical_sim',
        'cf_shipping_address' => 'u_shipping_address',
        'cf_shared_mail_info' => 'u_shared_mailbox_additional_information',
        'cf_shared_device_nam' => 'u_shared_device_name',
        'cf_mgr_first_name' => 'u_manager_name',
        'cf_mgr_last_name' => 'u_manager_name',
        'cf_mgr_email' => 'u_manager_email',
        'cf_bypass_action' => 'u_bypass_action',
        'cf_additional_inform' => 'u_additional_information',
        // '' => 'u_requester_name',
        // '' => 'u_requester_email',
        'cf_approver_name' => 'u_approver_name',
        'cf_approver_email' => 'u_approver_email',
        // '' => 'u_company',
        'cf_corp_mobile_numbe' => 'u_corporate_wireless_mobile_number',
        'cf_wire_mo_no' => 'u_corporate_wireless_mobile_number',
        'cf_device_model' => 'u_device_model',
        'cf_primary_user_emp_' => 'u_employee_email',
        'cf_pri_user_emp_name' => 'u_employee_first_name',
        'cf_p_ur_emp_fir_name' => 'u_employee_first_name',
        'cf_p_ur_emp_last_nam' => 'u_employee_last_name',
        'cf_p_ur_cost_center' => 'u_cost_center',
        'cf_p_ur_carrier' => 'u_wireless_carrier',
        'cf_p_ur_mob_number' => 'u_corporate_wireless_mobile_number',
        'cf_p_ur_imei' => 'u_imei',
        'cf_p_ur_sim' => 'u_physical_sim',
        'cf_p_ur_mgr_first' => 'u_manager_name',
        'cf_p_ur_mgr_last' => 'u_manager_name',
        'cf_p_ur_mgr_email' => 'u_manager_email',
        'cf_s_ur_emp_email' => 'u_secondary_email',
        'cf_new_own_email_add' => 'u_secondary_email',
        'cf_s_ur_emp_fir_name' => 'u_secondary_name',
        'cf_s_ur_emp_last_nam' => 'u_secondary_name',
        'cf_new_own_first_nam' => 'u_secondary_name',
        'cf_new_own_last_name' => 'u_secondary_name',
        'cf_s_ur_cost_center' => 'u_secondary_cost_center',
        'cf_s_ur_group' => 'u_secondary_group',
        'cf_s_ur_carrier' => 'u_secondary_carrier',
        'cf_s_ur_mob_number' => 'u_secondary_mobile_number',
        'cf_s_ur_imei' => 'u_secondary_imei',
        'cf_s_ur_sim' => 'u_secondary_sim',
        'cf_s_ur_mgr_first' => 'u_secondary_manager_name',
        'cf_s_ur_mgr_last' => 'u_secondary_manager_name',
        'cf_s_ur_mgr_email' => 'u_secondary_manager_email',
        'cf_shared_device_name' => 'u_shared_device_name',
        'cf_subscription_stat' => 'u_subscription_status',
        'cf_reassign_email' => 'u_reassign_employee_email_address',
        'cf_reassign_firstnam' => 'u_reassign_employee_first_name',
        'cf_reassign_last_nam' => 'u_reassign_employee_last_name',
        'cf_reassign_cc' => 'u_secondary_cost_center',
        'cf_unsuspend_date' => 'u_unsuspend_date',
        // 'cf_mgr_first_name, 'cf_mgr_last_name' => 'u_manager_name',
        'cf_suspension_date' => 'u_suspension_date',
        'cf_upgrd_eligible_da' => 'u_upgrade_eligible',
        'cf_cancellation_date' => 'u_cancellation_date',
        'cf_product_sku' => 'u_product_sku',
        'cf_request_type' => 'u_request_type',
        // '' => 'u_personal_mobile_number',
        'cf_p_carrier_name' => 'u_p_carrier_name',
        'cf_p_account_number' => 'u_p_account_number',
        'cf_p_holder_name' => 'u_p_account_holder',
        'cf_p_bill_address' => 'u_billing_address',
        'cf_color' => 'u_color_option',
        'cf_memory' => 'u_memory_option',
        'cf_rate_plan' => 'u_carrier_rate_plan',
        'cf_default_features' => 'u_default_features',
        'cf_feature_addons' => 'u_feature_addons',
        'cf_option_price' => 'u_options_price',
        'cf_product_price' => 'u_product_price',
        'cf_total' => 'u_order_total',
        'cf_work_notes' => 'u_work_notes',
        'cf_effective_transfe' => 'u_effective_transfer_date',
        'cf_alternate_email_a' => 'u_alternate_email_address',
        'cf_change_carrier' => 'u_carrier_change',
        'cf_cc_new_date' => 'u_new_cost_center_effective_date',
        'cf_program' => 'u_program',
        'cf_feat_action' => 'u_feature_action',
        'cf_service_type' => 'u_service_type',
        'cf_do_not_disconnect' => 'u_do_not_disconnect',
        'cf_location' => 'u_location',
        'cf_reason_request' => 'u_reason',
        'cf_accessory_selecti' => 'u_accessories',
        'cf_core_id' => 'u_core_id',
        'cf_job_level' => 'u_job_level',
        'cf_ee_company' => 'u_ee_company',
        'cf_manager_full_name' => 'u_manager_name',
        'cf_mgr_job_lvl' => 'u_manager_job_lvl',
        'cf_country_selection' => 'u_country',
        'cf_barangay' => 'u_barangay',
        'cf_eligibility_crite' => 'u_eligibility_criteria',
        'cf_subscription_type' => 'u_subscription_type',
        'cf_shipping_strt_add' => 'u_shipping_address',
        'cf_shipping_country' => 'u_shipping_country',
        'cf_shipping_state_pr' => 'u_state_province',
        'cf_shipping_city' => 'u_city',
        'cf_shipping_zip_post' => 'u_postal_code',
        'cf_shipping_phone_nu' => 'u_contact_number',
        'cf_alternate_phone_n' => 'u_contact_number',
        'cf_plan_country_code' => 'u_country',
        'cf_country_traveling' => 'u_country_travel',
        'cf_departure_date' => 'u_departure_date',
        'cf_return_date' => 'u_return_date',
        'cf_business_justific' => 'u_business_justification',
        'cf_needs_replacing' => 'u_replace',
        'cf_personal_number' => 'u_personal_mobile_number',
        'cf_manager_email_add' => 'u_manager_email',
        'cf_manager_job_level' => 'u_manager_job_lvl',
        'cf_approved_business' => 'u_travel_auth'
    );

    foreach ($ticketResult as $ticketData) {
        $key = $ticketData['key'];
        $value = $ticketData['value'];

        if (array_key_exists($key, $mappingFields)) {
            if ($key == 'cf_first_name' || $key == 'cf_p_ur_emp_fir_name') {
                // $recepientName = $value;
            } elseif ($key == 'cf_last_name' || $key == 'cf_p_ur_emp_last_nam') {
                // $recepientName .= !empty($recepientName) ? ' ' . $value : $value;
            } elseif ($key == 'cf_employee_email') {
                // $recepientEmail = $value;
            } elseif ($key == 'cf_p_ur_mgr_first' || $key == 'cf_mgr_first_name') {
                $managerName = $value;
            } elseif ($key == 'cf_p_ur_mgr_last' || $key == 'cf_mgr_last_name') {
                $managerName .= !empty($managerName) ? ' ' . $value : $value;
            } elseif ($key == 'cf_s_ur_mgr_first') {
                $secondaryManagerName = $value;
            } elseif ($key == 'cf_s_ur_mgr_last') {
                $secondaryManagerName .= !empty($secondaryManagerName) ? ' ' . $value : $value;
            } elseif($key == 'cf_s_ur_emp_fir_name' || $key == 'cf_s_ur_emp_last_nam' || $key == 'cf_new_own_first_nam' || $key == 'cf_new_own_last_name') {
                $secondaryName .= !empty($secondaryName) ? ' ' . $value : $value;
            } elseif ($key == 'cf_wireless_carrier' || $key == 'cf_p_ur_carrier') {
                $value = str_replace('&', '', $value);
            } 

            $data["insert"][$mappingFields[$key]] = $value; 
        } else {
            // Key not found in mapping, handle accordingly

            if ($key == 'cf_shipping_first_na') {
                $shippingName = $value;
            } elseif ($key == 'cf_shipping_last_nam') {
                $shippingName .= !empty($shippingName) ? ' ' . $value : $value;
            }
        }
    }

    if (!empty($shippingName)) {
        $data["insert"]["u_ship_to_name"] = $shippingName;
    }

    if (!empty($managerName)) {
        $data["insert"]["u_manager_name"] = $managerName;
    }

    if (!empty($secondaryManagerName)) {
        $data["insert"]["u_secondary_manager_name"] = $secondaryManagerName;
    }

    if (!empty($secondaryName)) {
        $data["insert"]["u_secondary_name"] = $secondaryName;
    }

    // Check if a user is logged in
    if (is_user_logged_in()) {

        // Get the user object
        $current_user = wp_get_current_user();

        // Get the user's display name
        $recepientName = $current_user->display_name;

        // Get the user's email address
        $recepientEmail = $current_user->user_email;
    }

    if (!empty($recepientName)) {
        $data["insert"]["u_requester_name"] = $recepientName;
    }

    if (!empty($recepientEmail)) {
        $data["insert"]["u_requester_email"] = $recepientEmail;
    }

    if($form->id == 12)
    {
        $lookupApiData = lookup_api(['EmailAddress' => $data["insert"]["u_secondary_email"], 'PhoneNumber' => '', 'IsPhonenumber' => '0']);
    } 
    else
    {
        $lookupApiData = lookup_api(['EmailAddress' => $data["insert"]["u_employee_email"], 'PhoneNumber' => '', 'IsPhonenumber' => '0']);
    }  


    //$lookupApiData = lookup_api(['EmailAddress' => $data["insert"]["u_employee_email"], 'PhoneNumber' => '', 'IsPhonenumber' => '0']);

    $data["insert"]["u_employee_id"] = $lookupApiData['data']['EmployeeId'];



    if (empty($data["insert"]["u_approver_name"])) {
        $data["insert"]["u_approver_name"] = $lookupApiData['data']['ManagerFirstName'] . ' ' . $lookupApiData['data']['ManagerLastName'];
    }

    if (empty($data["insert"]["u_approver_email"])) {
        $data["insert"]["u_approver_email"] = $lookupApiData['data']['ManagerEmailId'];
    }

    // Insert the approver name
    $name_insert_id = insert_fs_meta('ticket_meta', $ticket_ID, 'cf_approver_name', $data["insert"]["u_approver_name"]);

    // create_service_now_log('------Name Insert ID: ' . json_encode($name_insert_id));

    // Insert the approver email
    $email_insert_id = insert_fs_meta('ticket_meta', $ticket_ID, 'cf_approver_email', $data["insert"]["u_approver_email"]);

    // create_service_now_log('------Email Insert ID: ' . json_encode($email_insert_id));

    create_service_now_log('Formidibale Form to SNOW Data - ' . json_encode($data));

    // enable to SNOW
    create_ticket($data);

}

/**
 * Inserts a new meta record into the wp_fs_meta table.
 *
 * @param string $object_type The object type (e.g., 'ticket_meta').
 * @param int    $object_id   The ID of the object.
 * @param string $meta_key    The meta key to insert (e.g., 'cf_approver_name').
 * @param string $meta_value  The value for the meta key.
 * @return int|false The ID of the newly inserted row on success, false on failure.
 */
function insert_fs_meta($object_type, $object_id, $meta_key, $meta_value)
{
    global $wpdb;

    // Use the correct table name. In a real-world scenario, you should
    // use $wpdb->prefix . 'fs_meta' if that's the table name.
    $table_name = 'wp_fs_meta';

    // The data to be inserted.
    $data_to_insert = array(
        'object_type' => $object_type,
        'object_id' => $object_id,
        'key' => $meta_key,
        'value' => $meta_value,
        'created_at' => null, // Set to NULL or use current_time('mysql')
        'updated_at' => null, // Set to NULL or use current_time('mysql')
    );

    // The format of the data for security.
    $data_format = array(
        '%s', // object_type (string)
        '%d', // object_id (integer)
        '%s', // key (string)
        '%s', // value (string)
        '%s', // created_at (string)
        '%s', // updated_at (string)
    );

    $result = $wpdb->insert($table_name, $data_to_insert, $data_format);

    if ($result === false) {
        // Log an error if the insertion failed.
        error_log('Failed to insert into ' . $table_name . '. Error: ' . $wpdb->last_error);
        return false;
    }

    return $wpdb->insert_id;
}


add_action('wp_ajax_form_get_new_data', 'formGetNewData');
function formGetNewData($data = [])
{
    if (!empty($_POST['email'])) {

        $email = $_POST['email'];
        $data = ['EmailAddress' => $email, 'PhoneNumber' => '', 'IsPhonenumber' => '0'];
    }
    $result = lookup_api_new($data);



    if (!empty($result)) {
        if (!empty($_POST['email'])) {
            wp_send_json($result);
            die;
        } else {
            return $result;
        }
    } else {
        return [];
    }

}

add_action('wp_ajax_form_get_data', 'formGetData');
function formGetData($data = [])
{
    if (!empty($_POST['email'])) {

        $email = $_POST['email'];
        $data = ['EmailAddress' => $email, 'PhoneNumber' => '', 'IsPhonenumber' => '0'];
    }
    $result = lookup_api($data);

    /*
    $result = '{
        "CarrierStatus": "Active",
        "ContractExpirationDate": "09/16/2025",
        "CostCentre": "601.71.5050300",
        "DeviceModel": "Apple iPhone 12 128GB",
        "EmailAddress": "adele.lane@fraserhealth.ca",
        "EmployeeId": 88833304,
        "EmployeeStatus": "ACTIVE",
        "EmployeeSubType": "Cost Center Directors",
        "FirstName": "CAROL",
        "LastName": "LANE",
        "ManagerEmailId": "amrit.rai@fraserhealth.ca",
        "ManagerEmployeeId": "81342828",
        "ManagerFirstName": "AMRIT",
        "ManagerLastName": "RAI",
        "ServiceType": " ",
        "SubscriptionNumber": "4049804344",
        "WirelessCarrier": "Rogers Wireless"
    }';
    */

    //$result = json_decode($result,TRUE);


    if (!empty($result)) {
        if (!empty($_POST['email'])) {
            wp_send_json($result);
            die;
        } else {
            return $result;
        }
    } else {
        return [];
    }

}

add_action('wp_ajax_form_get_data_with_mobile', 'formGetDataFromMobile');
function formGetDataFromMobile($data = [])
{
    if (!empty($_POST['mobile'])) {

        $mobile = $_POST['mobile'];
        $data = ['MobileNo' => $mobile];
    }
    $result = lookup_api_via_mobile($data);



    //$result = json_decode($result,TRUE);


    if (!empty($result)) {
        if (!empty($_POST['mobile'])) {
            wp_send_json($result);
            die;
        } else {
            return $result;
        }
    } else {
        return [];
    }

}




add_filter('frm_setup_edit_fields', function ($fields, $values) {
    if (!is_user_logged_in()) {
        return $fields; // If user is not logged in, do nothing
    }

    $current_user = wp_get_current_user();
    $allowed_roles = ['client_admin', 'manager'];

    // Check if user role is not in allowed roles
    if (!array_intersect($allowed_roles, $current_user->roles)) {
        foreach ($fields as $key => $field) {
            if ($field['id'] == 423) {
                unset($fields[$key]); // Hide field 423
            }
        }
    }

    return $fields;
}, 10, 2);

add_action('wp_ajax_form_get_lookup_data', 'formGetLookupData');

function formGetLookupData($data = [])
{

    if (!empty($_POST['searchBy'])) {

        $searchBy = $_POST['searchBy'];

        if ($searchBy == 'email') {
            //echo 'dssd';die();
            $email = $_POST['searchItem'];
            //echo  $_POST['searchItem'].'email'; die();

            $data = ['EmailAddress' => $email, 'PhoneNumber' => '', 'IsPhonenumber' => '0'];
        } else {
            $MobileNo = $_POST['searchItem'];
            //echo  $_POST['searchItem'].'mobile'; die();
            $data = ['EmailAddress' => '', 'PhoneNumber' => $MobileNo, 'IsPhonenumber' => '1'];
        }
    }

    // create_service_now_log('formGetData - ' . json_encode($data));
    $result = lookup_api($data);
    // create_service_now_log('result - ' . json_encode($result));
    /*
    $result = '{
        "CarrierStatus": "Active",
        "ContractExpirationDate": "09/16/2025",
        "CostCentre": "601.71.5050300",
        "DeviceModel": "Apple iPhone 12 128GB",
        "EmailAddress": "adele.lane@fraserhealth.ca",
        "EmployeeId": 88833304,
        "EmployeeStatus": "ACTIVE",
        "EmployeeSubType": "Cost Center Directors",
        "FirstName": "CAROL",
        "LastName": "LANE",
        "ManagerEmailId": "amrit.rai@fraserhealth.ca",
        "ManagerEmployeeId": "81342828",
        "ManagerFirstName": "AMRIT",
        "ManagerLastName": "RAI",
        "ServiceType": " ",
        "SubscriptionNumber": "4049804344",
        "WirelessCarrier": "Rogers Wireless"
    }';
    */

    //$result = json_decode($result,TRUE);


    if (!empty($result)) {
        if (!empty($_POST['searchItem'])) {
            wp_send_json($result);
            die;
        } else {
            return $result;
        }
    } else {
        return [];
    }

}

add_action('wp_ajax_form_get_lookup_new_data', 'formGetLookupNewData');
function formGetLookupNewData($data = [])
{

    if (!empty($_POST['searchBy'])) {

        $searchBy = $_POST['searchBy'];

        if ($searchBy == 'email') {
            //echo 'dssd';die();
            $email = $_POST['searchItem'];
            //echo  $_POST['searchItem'].'email'; die();

            $data = ['EmailAddress' => $email, 'PhoneNumber' => '', 'IsPhonenumber' => '0'];
        } else {
            $MobileNo = $_POST['searchItem'];
            //echo  $_POST['searchItem'].'mobile'; die();
            $data = ['EmailAddress' => '', 'PhoneNumber' => $MobileNo, 'IsPhonenumber' => '1'];
        }
    }

    // create_service_now_log('formGetData - ' . json_encode($data));
    $result = lookup_api_new($data);
    // create_service_now_log('result - ' . json_encode($result));
    /*
    $result = '{
        "CarrierStatus": "Active",
        "ContractExpirationDate": "09/16/2025",
        "CostCentre": "601.71.5050300",
        "DeviceModel": "Apple iPhone 12 128GB",
        "EmailAddress": "adele.lane@fraserhealth.ca",
        "EmployeeId": 88833304,
        "EmployeeStatus": "ACTIVE",
        "EmployeeSubType": "Cost Center Directors",
        "FirstName": "CAROL",
        "LastName": "LANE",
        "ManagerEmailId": "amrit.rai@fraserhealth.ca",
        "ManagerEmployeeId": "81342828",
        "ManagerFirstName": "AMRIT",
        "ManagerLastName": "RAI",
        "ServiceType": " ",
        "SubscriptionNumber": "4049804344",
        "WirelessCarrier": "Rogers Wireless"
    }';
    */

    //$result = json_decode($result,TRUE);


    if (!empty($result)) {
        if (!empty($_POST['searchItem'])) {
            wp_send_json($result);
            die;
        } else {
            return $result;
        }
    } else {
        return [];
    }

}
/*
 *
 */


add_shortcode('ticket_id', 'ticket_id_shortcode');
function ticket_id_shortcode($atts)
{
    $entry_id = isset($atts['entry_id']) ? intval($atts['entry_id']) : 0;
    if (!$entry_id)
        return '';

    global $wpdb;
    $sql = "Select * from wp_fs_tickets as wft
    order by wft.id desc 
    limit 0,1";

    $results = $wpdb->get_results($sql, ARRAY_A);
    if (!empty($results)) {
        // Access the 'id' from the first row
        $id = $results[0]['id'];
        $ticket_ID = (int) $id;
    }
    $ticket_id = isset($ticket_ID) ? "<a style=\"border: 3px dashed;
    padding: 2px 16px;
    margin-bottom: 10px !important;
    border-color: #821d36;
    font-size: 20px;\" href=\"/my-requests/view-ticket/{$ticket_ID}\">#{$ticket_ID}</a>" : null;
    return $ticket_id ? "{$ticket_id}" : "No ticket found.";
}
?>