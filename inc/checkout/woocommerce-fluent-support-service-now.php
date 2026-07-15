<?php

if (!defined('ABSPATH')) {
    exit; // Exit if accessed directly.
}

add_action('woocommerce_checkout_order_processed', 'create_service_now_ticket', 10);
function create_service_now_ticket($order_id)
{
    $order = wc_get_order($order_id);

    if (!$order) {
        return;
    }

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
    $data["insert"]["u_company"] = 'interpipeline';
    $data["insert"]["u_order_number"] = 'fs-' . $ticket_ID;

    // create_service_now_log('------Ticket Result: ' . json_encode($ticketResult));

    $recepientName = $managerName = $secondaryName = $secondaryManagerName = $optionsPrice = '';

    foreach ($order->get_items() as $item) {
        // Get meta data for each item
        // $item_meta = $item->get_meta_data(); // Get all item meta data

        $product_id = $item->get_product_id();
        $quantity = $item->get_quantity();
        $line_total = $item->get_total();
        $product = wc_get_product($product_id);
        $sku = $product->get_sku();
        $title = $product->get_title();
    }

    foreach ($ticketResult as $ticketData) {
        if ($ticketData['key'] == 'cf_request_type') {
            $data["insert"]["u_service_request_type"] = str_replace('&', 'And', $ticketData['value']);
        }

        if ($ticketData['key'] == 'cf_first_name') {
            $data["insert"]["u_employee_first_name"] = $ticketData['value'];
            $recepientName = $ticketData['value'];
        }

        if ($ticketData['key'] == 'cf_last_name') {
            $data["insert"]["u_employee_last_name"] = $ticketData['value'];
            $recepientName = $recepientName . ' ' . $ticketData['value'];
        }

        if ($ticketData['key'] == 'cf_employee_email') {
            $data["insert"]["u_employee_email"] = $ticketData['value'];
        }

        if ($ticketData['key'] == 'cf_personal_number') {
            $data["insert"]["u_personal_mobile_number"] = $ticketData['value'];
        }

        if ($ticketData['key'] == 'cf_corp_mobile_numbe' || $ticketData['key'] == 'cf_p_ur_mob_number') {
            $data["insert"]["u_mobile_number"] = $ticketData['value'];
        }

        if ($ticketData['key'] == 'cf_wireless_carrier' || $ticketData['key'] == 'cf_p_ur_carrier') {
            $data["insert"]["u_wireless_carrier"] = $ticketData['value'];
        }

        if ($ticketData['key'] == 'cf_los_cost_centre' || $ticketData['key'] == 'cf_p_ur_cost_center') {
            $data["insert"]["u_cost_center"] = $ticketData['value'];
        }

        if ($ticketData['key'] == 'cf_billable_cost_cen') {
            $data["insert"]["u_billable_cost_center"] = $ticketData['value'];
        }

        if ($ticketData['key'] == 'cf_mobile_device_sel') {
            $deviceAndQtyArray = extractDeviceAndQuantity($ticketData['value']);

            $data["insert"]["u_device_model"] = $deviceAndQtyArray['device'];
            $data["insert"]["u_product_sku"] = $sku;
            $data["insert"]["u_product_quantity"] = $deviceAndQtyArray['qty'];
            $data["insert"]["u_price"] = $deviceAndQtyArray['price'];
        }

        if ($ticketData['key'] == 'cf_total_cost_of_own') {
            $totalCostOfOwnership = explode(':',$ticketData['value']);
            $data["insert"]["u_annual_tco"] = $totalCostOfOwnership[1];
        }

        if ($ticketData['key'] == 'cf_accessory_selecti') {
            // if (strpos($ticketData['value'], ',') !== false) {
            //     $accessoryArray = explode('|', str_replace(',', '|', $ticketData['value']));
            //     $accessoryArrayUnique = array_unique($accessoryArray);
            //     $accessories = implode(',', $accessoryArrayUnique);
            // } else {
            //     $accessoryArray = explode('|', $ticketData['value']);
            //     $accessories = $accessoryArray[0];
            // }

            $data["insert"]["u_accessories"] = $ticketData['value'];
        }

        if ($ticketData['key'] == 'cf_service_type') {
            $data["insert"]["u_service_type"] = $ticketData['value'];
        }
        
        if ($ticketData['key'] == 'cf_sim_card_number' || $ticketData['key'] == 'cf_p_ur_sim') {
            $data["insert"]["u_physical_sim"] = trim($ticketData['value']);
        }

        if ($ticketData['key'] == 'cf_esim_sim') {
            $data["insert"]["u_sim_type"] = $ticketData['value'];
        }

        if ($ticketData['key'] == 'cf_imei' || $ticketData['key'] == 'cf_p_ur_imei') {
            $data["insert"]["u_imei"] = $ticketData['value'];
        }

        if ($ticketData['key'] == 'cf_upgrd_eligible_da') {
            $data["insert"]["u_upgrade_eligible"] = $ticketData['value'];
        }

        if ($ticketData['key'] == 'cf_subscription_stat') {
            $data["insert"]["u_subscription_status"] = $ticketData['value'];
        }
        
        if ($ticketData['key'] == 'cf_area_code_request') {
            $data["insert"]["u_area_code_requested"] = $ticketData['value'];
        }

        if ($ticketData['key'] == 'cf_int_features') {
            $data["insert"]["u_international_feature_required"] = $ticketData['value'];
        }

        if ($ticketData['key'] == 'cf_unsuspend_date') {
            $data["insert"]["u_unsuspend_date"] = $ticketData['value'];
        }
        
        if($ticketData['key'] == 'cf_suspension_date') {
            $data["insert"]["u_suspension_date"] = $ticketData['value'];
        }

        if ($ticketData['key'] == 'cf_reassign_email') {
            $data["insert"]["u_reassign_employee_email_address"] = $ticketData['value'];
        }
        
        if ($ticketData['key'] == 'cf_reassign_firstnam') {
            $data["insert"]["u_reassign_employee_first_name"] = $ticketData['value'];
        }

        if ($ticketData['key'] == 'cf_reassign_last_nam') {
            $data["insert"]["u_reassign_employee_last_name"] = $ticketData['value'];
        }
        
        if ($ticketData['key'] == 'cf_change_cc_new') {
            $data["insert"]["u_reassign_employee_mobile_number"] = $ticketData['value'];
        }
        
        if ($ticketData['key'] == 'cf_cc_new_date') {
            $data["insert"]["u_new_cost_center_effective_date"] = $ticketData['value'];
        }

        if ($ticketData['key'] == 'cf_email_sign_auth') {
            $data["insert"]["u_employee_email_signing_authority"] = $ticketData['value'];
        }
        
        if ($ticketData['key'] == 'cf_cancellation_date') {
            $data["insert"]["u_cancellation_date"] = $ticketData['value'];
        }

        if ($ticketData['key'] == 'cf_departure_date') {
            $data["insert"]["u_departure_date"] = $ticketData['value'];
        }
        
        if ($ticketData['key'] == 'cf_return_date') {
            $data["insert"]["u_return_date"] = $ticketData['value'];
        }        

        if ($ticketData['key'] == 'cf_effective_transfe') {
            $data["insert"]["u_effective_transfer_date"] = $ticketData['value'];
        }

        if ($ticketData['key'] == 'cf_alternate_email_a') {
            $data["insert"]["u_alternate_email_address"] = $ticketData['value'];
        }
        
        if ($ticketData['key'] == 'cf_personal_carrier_') {
            $data["insert"]["u_personal_carrier_information"] = $ticketData['value'];
        }

        if ($ticketData['key'] == 'cf_additional_inform') {
            $data["insert"]["u_additional_information"] = $ticketData['value'];
        }   
        
        if ($ticketData['key'] == 'cf_area_code_desired') {
            $data["insert"]["u_area_code_desired"] = $ticketData['value'];
        }
        
        if ($ticketData['key'] == 'cf_change_cc_current') {
            $data["insert"]["u_billable_cost_center"] = $ticketData['value'];
        }
        
        if ($ticketData['key'] == 'cf_reassign_cc') {
            $data["insert"]["u_new_billable_cost_center"] = $ticketData['value'];
        }

        if ($ticketData['key'] == 'cf_do_you_need_a_sim') {
            $data["insert"]["u_sim_needed"] = $ticketData['value'];
        }
        
        if ($ticketData['key'] == 'cf_eid') {
            $data["insert"]["u_eid"] = $ticketData['value'];
        }
        
        if ($ticketData['key'] == 'cf_esim') {
            $data["insert"]["u_esim"] = $ticketData['value'];
        }
        
        if ($ticketData['key'] == 'cf_imei1') {
            $data["insert"]["u_imei1"] = $ticketData['value'];
        }

        if ($ticketData['key'] == 'cf_imei2') {
            $data["insert"]["u_imei2"] = $ticketData['value'];
        }
        
        if ($ticketData['key'] == 'cf_p_carrier_name') {
            $primaryCarrierName = explode('|', $ticketData['value']);
            $data["insert"]["u_p_carrier_name"] = trim($primaryCarrierName[0]);
        }
        
        if ($ticketData['key'] == 'cf_p_bill_address') {
            $data["insert"]["u_billing_address"] = $ticketData['value'];
        }

        if ($ticketData['key'] == 'cf_p_account_number') {
            $data["insert"]["u_p_account_number"] = $ticketData['value'];
        }
        
        if ($ticketData['key'] == 'cf_p_holder_name') {
            $data["insert"]["u_p_account_holder"] = $ticketData['value'];
        }
        
        if ($ticketData['key'] == 'cf_p_ur_mgr_first' || $ticketData['key'] == 'cf_mgr_first_name') {
            $managerName = $ticketData['value'];
        }

        if ($ticketData['key'] == 'cf_p_ur_mgr_last' || $ticketData['key'] == 'cf_mgr_last_name') {
            $managerName = $managerName . ' ' . $ticketData['value'];
        }

        if ($ticketData['key'] == 'cf_p_ur_mgr_email') {
            $data["insert"]["u_manager_email"] = $ticketData['value'];
        }

        if ($ticketData['key'] == 'cf_carrier_t_out') {
            $data["insert"]["u_carrier_transfer_out"] = $ticketData['value'];
        }
        
        if ($ticketData['key'] == 'cf_s_ur_emp_email') {
            $data["insert"]["u_secondary_email"] = $ticketData['value'];
        }
        
        if ($ticketData['key'] == 'cf_s_ur_emp_fir_name') {
            $secondaryName = $ticketData['value'];
        }

        if ($ticketData['key'] == 'cf_s_ur_emp_last_nam') {
            $secondaryName = $secondaryName . ' ' . $ticketData['value'];
        }

        if ($ticketData['key'] == 'cf_s_ur_imei') {
            $data["insert"]["u_secondary_imei"] = $ticketData['value'];
        }
        
        if ($ticketData['key'] == 'cf_s_ur_sim') {
            $data["insert"]["u_secondary_sim"] = $ticketData['value'];
        }

        if ($ticketData['key'] == 'cf_s_ur_mob_number') {
            $data["insert"]["u_secondary_mobile_number"] = $ticketData['value'];
        }

        if ($ticketData['key'] == 'cf_s_ur_carrier') {
            $data["insert"]["u_secondary_carrier"] = $ticketData['value'];
        }

        if ($ticketData['key'] == 'cf_s_ur_cost_center') {
            $data["insert"]["u_secondary_cost_center"] = $ticketData['value'];
        }

        if ($ticketData['key'] == 'cf_s_ur_mgr_first') {
            $secondaryManagerName = $ticketData['value'];
        }

        if ($ticketData['key'] == 'cf_s_ur_mgr_last') {
            $secondaryManagerName = $secondaryManagerName . ' ' . $ticketData['value'];
        }

        if ($ticketData['key'] == 'cf_s_ur_mgr_email') {
            $data["insert"]["u_secondary_manager_email"] = $ticketData['value'];
        }

        if ($ticketData['key'] == 'cf_mgr_email') {
            $data["insert"]["u_manager_email"] = $ticketData['value'];
        }

        if ($ticketData['key'] == 'cf_color') {
            $colorOptionArray = explode('|', $ticketData['value']);
            $data["insert"]["u_color_option"] = trim($colorOptionArray[0]);
        }

        if ($ticketData['key'] == 'cf_memory') {
            $memoryOptionArray = explode('|', $ticketData['value']);
            $data["insert"]["u_memory_option"] = trim($memoryOptionArray[0]);
        }

        if ($ticketData['key'] == 'cf_rate_plan') {
            $ratePlanOptionArray = explode('|', $ticketData['value']);
            $data["insert"]["u_carrier_rate_plan"] = trim($ratePlanOptionArray[0]);
        }
        
        if ($ticketData['key'] == 'cf_add_remove_featur') {
            $data["insert"]["u_feature_addons"] = $ticketData['value'];
        }

        if ($ticketData['key'] == 'cf_option_price') {
            $data["insert"]["u_options_price"] = $ticketData['value'];
        }

        if ($ticketData['key'] == 'cf_total') {
            $data["insert"]["u_order_total"] = $ticketData['value'];
        }

        if ($ticketData['key'] == 'cf_feat_action') {
            $data["insert"]["u_feature_action"] = $ticketData['value'];
        }

        if ($ticketData['key'] == 'cf_notes') {
            $data["insert"]["u_work_notes"] = $ticketData['value'];
        }

        if ($ticketData['key'] == 'cf_additional_inform') {
            $data["insert"]["u_additional_information"] = $ticketData['value'];
        }

        if ($ticketData['key'] == 'cf_account_name') {
            $accountNameArray = explode('|', $ticketData['value']);
            $data["insert"]["u_account_name"] = trim($accountNameArray[0]);
        }

        if ($ticketData['key'] == 'cf_account_number') {
            $accountNumberArray = explode('|', $ticketData['value']);
            $data["insert"]["u_account_number"] = trim($accountNumberArray[0]);
        }

        if ($ticketData['key'] == 'cf_primary_user_emp_') {
            $data["insert"]["u_employee_email"] = $ticketData['value'];
        }

        if ($ticketData['key'] == 'cf_primary_user_emp_fi') {
            $data["insert"]["u_employee_first_name"] = $ticketData['value'];
        }

        // if ($ticketData['key'] == 'cf_pri_user_emp_name') {
        //     $data["insert"]["u_employee_last_name"] = $ticketData['value'];
        // }
        // cf_pri_user_emp_name
        // u_employee_first_name, u_employee_last_name

        if ($ticketData['key'] == 'cf_p_ur_emp_fir_name') {
            $data["insert"]["u_employee_first_name"] = $ticketData['value'];
        }
        
        if ($ticketData['key'] == 'cf_p_ur_emp_last_nam') {
            $data["insert"]["u_employee_last_name"] = $ticketData['value'];
        }

        if ($ticketData['key'] == 'cf_carrier_to_port') {
            $data["insert"]["u_new_wireless_carrier"] = $ticketData['value'];
        }

        if($ticketData['key'] == 'cf_color') {
            $colorOptionArray = explode('|', $ticketData['value']);
            $data["insert"]["u_color_option"] = trim($colorOptionArray[0]);
        }

        if($ticketData['key'] == 'cf_memory') {
            $memoryOptionArray = explode('|', $ticketData['value']);
            $data["insert"]["u_memory_option"] = trim(str_replace('+', '', $memoryOptionArray[0]));
            $optionsPrice = str_replace(array('(', ')'), '', trim($memoryOptionArray[2]));
        }

        if($ticketData['key'] == 'cf_pricing_opt_avail') {
            $pricingOptionArray = explode('|', $ticketData['value']);
            $optionsPrice = str_replace(array('(', ')'), '', trim($pricingOptionArray[1]));
        }

        if($ticketData['key'] == 'cf_option_price') {
            $optionsPrice = $ticketData['value'];
        }
    }

    if(!isset($data["insert"]["u_device_model"])) {
        $data["insert"]["u_device_model"] = $title;
        $data["insert"]["u_product_sku"] = $sku;
        $data["insert"]["u_product_quantity"] = $quantity;


        if(strpos($line_total, '.') !== false) {
            if (!empty($optionsPrice)) {
                $productPrice = $line_total - str_replace(array('$',','), '', $optionsPrice);
                $data["insert"]["u_price"] = '$'.$productPrice;
            } else {
                $data["insert"]["u_price"] = '$'.$line_total;
            }   
        } else {
            if (!empty($optionsPrice)) {
                $productPrice = $line_total - str_replace(array('$',','), '', $optionsPrice);
                $data["insert"]["u_price"] = '$'.$productPrice.'.00';
            } else {
                $data["insert"]["u_price"] = '$'.$line_total.'.00';
            }
        }
        
    }

    if(!empty($optionsPrice)) {
        $data["insert"]["u_options_price"] = $optionsPrice;
    }

    if(!empty($recepientName)) {
        $data["insert"]["u_recipient_name"] = $recepientName;
    }

    if(!empty($managerName)) {
        $data["insert"]["u_manager_name"] = $managerName;
    }

    if(!empty($secondaryName)) {
        $data["insert"]["u_secondary_name"] = $secondaryName;
    }

    if(!empty($secondaryManagerName)) {
        $data["insert"]["u_secondary_manager_name"] = $secondaryManagerName;
    }

    $lookupApiData = lookup_api(['EmailAddress' => $data["insert"]["u_employee_email"], 'PhoneNumber' => '', 'IsPhonenumber' => '0']);

    $data["insert"]["u_employee_id"] = $lookupApiData['data']['EmployeeId'];
    $data["insert"]["u_approver_name"] = $lookupApiData['data']['ManagerFirstName'] . ' ' . $lookupApiData['data']['ManagerLastName'];
    $data["insert"]["u_approver_email"] = $lookupApiData['data']['ManagerEmailId'];

    $data["insert"]["u_ship_to_name"] = $order->get_shipping_first_name() . ' ' . $order->get_shipping_last_name();
    $data["insert"]["u_shipping_address"] = $order->get_shipping_address_1();
    $data["insert"]["u_city"] = $order->get_shipping_city();
    $data["insert"]["u_state_province"] = $order->get_shipping_state();
    $data["insert"]["u_postal_code"] = $order->get_shipping_postcode();
    $data["insert"]["u_country"] = $order->get_shipping_country();
    $data["insert"]["u_work_notes"] = $order->get_customer_note();
    $data["insert"]["u_order_total"] = '$' . $order->get_total();

    $data["insert"]["u_description"] = '';

    // create_service_now_log('Woocommerce to SNOW Data : ' . json_encode($data));
    create_ticket($data);
}

function extractDeviceAndQuantity($inputString): array|null
{
    $mobileDeviceArray = explode(' (QTY -', $inputString);
    $mobileDevicePriceArray = explode(':', $inputString);

    if (is_array($mobileDeviceArray) && !empty($mobileDeviceArray)) {
        $mobileDevice = $mobileDeviceArray[0];
        $deviceQty = explode(':', str_replace(')', '', $mobileDeviceArray[1]));
        $data = [
            'device' => $mobileDevice,
            'qty' => $deviceQty[0],
            'price' => $mobileDevicePriceArray[1]
        ];
        return $data;
    } else {
        // Return null or a default value if no match is found.
        return null;
    }
}

?>