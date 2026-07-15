<?php
add_shortcode('elg_lookup', 'eligibility_lookup');
function eligibility_lookup()
{
    ?>
    <style>
        a.upgrad-cop-dev-button {
            background: #005293;
            color: #fff;
            padding: 13px 40px;
            display: inline-block;
            border-radius: 29px;
            font-weight: 400;
            letter-spacing: 1px !important;
            font-size: 13px;
            line-height: 21px;
        }

        a:hover.upgrad-cop-dev-button {
            background: #333;
        }

        .topfield {
            display: flex;
            justify-content: space-between;
        }

        .innerdiv {
            width: 30%;
        }

        .innerdiv input {
            margin-top: 8px !important;
        }

        .toptext {
            text-align: center;
            font-size: 18px;
            font-weight: 500;
            color: #000;
            padding: 0 0 19px;
        }

        .innerdiv {
            color: #000;
        }

        .lookup {
            background: #005293 !important;
            color: #fff !important;
            margin-left: 10px !important;
        }

        .botbottom {
            text-align: center;
        }

        .customselectDrop {
            padding: 11px;
            background: #fff;
            border: 1px solid #ccc;
            font-weight: 300;
            color: #7e7e7e;
            margin: 10px 8px 15px 0;
            width: 100%;
        }

        .infodivs {
            width: 100%;
            display: flex;
            justify-content: space-between;
            flex-wrap: wrap;
        }

        .infoinnerdiv input {
            margin: 0 !important;
            border: none !important;
            font-weight: 500 !important;
            border: 1px solid #e5e5e5 !important;
        }

        .infoinnerdiv {
            width: 48%;
            display: block;
            align-items: center;
            margin-bottom: 17px;
        }

        .infoinnerdiv span {
            width: 230px;
            color: #000;
        }

        .inFo h4 {
            text-align: center;
        }

        .topfield.searchfield .innerdiv {
            width: 31%;
            align-items: center;
        }

        .topfield.searchfield .innerdiv:first-child {
            text-align: right;
            padding-top: 16px;
        }

        .informationouter {
            justify-content: center;
            flex-wrap: wrap;
        }

        .informationouter .innerdiv {
            width: auto !important;
        }

        .informationouter .innerdiv select {
            width: 252px !important;
            height: 41px;
        }

        ,
        .informationouter .innerdiv input {
            width: 252px !important;
            height: 44px;
        }

        .informationouter .innerdiv select,
        .informationouter .innerdiv input {
            width: 252px !important;
            margin-left: 8px !important;
            margin-bottom: 14px !important;
            margin-top: 8px !important;
        }
    </style>

    <?php
    $current_user = wp_get_current_user();
    $user_name = $current_user->display_name;
    $first_name = $current_user->first_name;
    $last_name = $current_user->last_name;
    $uemail = $current_user->user_email;
    $role = $current_user->roles;
    $result = lookup_api_new(['EmailAddress' => $uemail, "PhoneNumber" => "", "IsPhonenumber" => "0"]);


    
//     $service_types = explode(',', $result['data']['ServiceType']);
//     $SubscriptionNumber = array_unique(explode(',', $result['data']['SubscriptionNumber']));
//     $WirelessCarrier = explode(',', $result['data']['WirelessCarrier']);
//     $DeviceModel = '';
//     $CarrierStatus = explode(',', $result['data']['CarrierStatus']);
//     $ContractExpirationDate = explode(',', $result['data']['ContractExpirationDate']);
//     $BillableCostCentre = explode(',', $result['data']['BillableCostCentre']);
//     $SubscriptionCountry = explode(',', $result['data']['SubscriptionCountry']);
//     $BusinessJustification = explode(',', $result['data']['BusinessJustification']);
//     $SubscriptionType = explode(',', $result['data']['SubscriptionType']);
//     $losCostCentre = explode(',', $result['data']['LOSCostCentre']);
//     $RoleAssignment = explode(',', $result['data']['RoleAssignment']);
//    // echo $role[0];

//     $clean_service_types = array_filter(array_map('trim', $service_types), function ($value, $key) {
//         return $value !== "" && trim($key) !== "";
//     }, ARRAY_FILTER_USE_BOTH);

//     $service_type_fst_index = array_keys($clean_service_types)[0];


  if(isset($result['data']['ServiceType']) && $result['data']['ServiceType'] != '') {
       $service_types = explode(',', $result['data']['ServiceType']);
    } 
    else 
    {
        $service_types = [''];
    }
    if(isset($result['data']['SubscriptionNumber']) && $result['data']['SubscriptionNumber'] != '') {       
        $SubscriptionNumber = array_unique(explode(',', $result['data']['SubscriptionNumber']));
    }   
    else 
    {
        $SubscriptionNumber = [''];
    }
    if(isset($result['data']['WirelessCarrier']) && $result['data']['WirelessCarrier'] != '') {
        $WirelessCarrier = explode(',', $result['data']['WirelessCarrier']);
    }
    else
    {
       $WirelessCarrier = [''];
    }
    if(isset($result['data']['CarrierStatus']) && $result['data']['CarrierStatus'] != '') {
        $CarrierStatus = explode(',', $result['data']['CarrierStatus']);
    }
    else
    {
       $CarrierStatus = [''];
    }
    if(isset($result['data']['ContractExpirationDate']) && $result['data']['ContractExpirationDate'] != '') {
        $ContractExpirationDate = explode(',', $result['data']['ContractExpirationDate']);
    }
    else
    {
       $ContractExpirationDate = [''];
    }
    if(isset($result['data']['BillableCostCentre']) && $result['data']['BillableCostCentre'] != '') {
        $BillableCostCentre = explode(',', $result['data']['BillableCostCentre']);
    }
    else
    {
       $BillableCostCentre = [''];
    }
    if(isset($result['data']['Country']) && $result['data']['Country'] != '') {
        $SubscriptionCountry = explode(',', $result['data']['Country']);
    }
    else
    {
       $SubscriptionCountry = [''];
    }
    if(isset($result['data']['BusinessJustification']) && $result['data']['BusinessJustification'] != '') {
        $BusinessJustification = explode(',', $result['data']['BusinessJustification']);
    }
    else
    {
       $BusinessJustification = [''];
    }
    if(isset($result['data']['SubscriptionType']) && $result['data']['SubscriptionType'] != '') {
        $SubscriptionType = explode(',', $result['data']['SubscriptionType']);
    }
    else
    {
       $SubscriptionType = [''];
    }

    if(isset($result['data']['LOSCostCentre']) && $result['data']['LOSCostCentre'] != '') {
        $LOSCostCentre = explode(',', $result['data']['LOSCostCentre']);
    }
    else
    {
       $LOSCostCentre = [''];
    }
    if(isset($result['data']['RoleAssignment']) && $result['data']['RoleAssignment'] != '') {
        $RoleAssignment = explode(',', $result['data']['RoleAssignment']);
    }
    else
    {
       $RoleAssignment = [''];
    }
    $DeviceModel = '';
   // echo $role[0];

    // print_r($result);   
    // die();

    //print_r($WirelessCarrier);
    if($SubscriptionNumber)
    {
        $clean_service_types = array_filter(array_map('trim', $SubscriptionNumber), function ($value, $key) {
        return $value !== "" && trim($key) !== "";
    }, ARRAY_FILTER_USE_BOTH);
    $service_type_fst_index = array_keys($clean_service_types)[0];

    }


    $api_res = $result['data'];

    //$filteredData = array_intersect_key($api_res, array_flip(['DeviceModel', 'CarrierStatus', 'WirelessCarrier', 'ContractExpirationDate', 'LOSCostCentre', 'SubscriptionCountry', 'BusinessJustification', 'SubscriptionType', 'ServiceType', 'RoleAssignment']));
     if (is_array($api_res)) {
       $filteredData = array_intersect_key($api_res, array_flip(['DeviceModel', 'CarrierStatus', 'WirelessCarrier', 'ContractExpirationDate', 'LOSCostCentre', 'SubscriptionCountry', 'BusinessJustification', 'SubscriptionType', 'ServiceType', 'RoleAssignment', 'Country']));
    }   
    ?>
    <?php if (is_user_logged_in()) { ?>
        <?php if ($role[0] == 'employee' || $role[1] == 'employee') { ?>
            <div class="toptext" style="display:none;">Please enter in the employee’s email address and click on "Submit Lookup
                Request" to view their
                mobile subscription information. </div>
        <?php } else {
            ?>
            <div class="toptext">Please enter in the employee’s email address and click on "Submit Lookup Request" to view their
                mobile subscription information. </div>
        <?php } ?>

        <form>
            <div class="topfield searchfield informationouter">
                <div class="innerdiv lookupby">Lookup By : </div>
                <div class="innerdiv">

                    <select name="searchBy" id="searchBy" class="customselectDrop">
                        <option value="email" selected> Email </option>
                         <?php   if ( in_array( 'client_admin', (array) $current_user->roles, true ) ||  in_array( 'help_desk', (array) $current_user->roles, true ) ) { ?>
                            <option value="mobileNumber"> Mobile Number </option> 
                        <?php } ?>
                        
                    </select>
                </div>
                <div class="innerdiv">

                    <input type="text" <?php if (  in_array( 'employee', (array) $current_user->roles, true )) { ?> disabled <?php } ?>
                        name="searchItem" id="searchItem" value="<?php echo $uemail; ?>" placeholder="Enter Lookup Item." />



                </div>
            </div>
            <?php if (  in_array( 'employee', (array) $current_user->roles, true )) { ?>
                <div class="botbottom" style="display:none;"><input type="submit" class="button lookup"
                        value="Submit Lookup Request"></div>
            <?php } else { ?>
                <div class="botbottom"><input type="submit" class="button lookup" value="Submit Lookup Request"></div>
            <?php } ?>
        </form>

        <p style="color:red; font-weight: bold; display: none;" class="showUpgradeRequest">

            Unable to find information for the email address entered, we can not proceed with this request.
        </p>

        <div class="inFo">
            <h4>Employee Subscription Information</h4>

            <div class="inFoContent">
                <div class="infodivs">
                    <div class="infoinnerdiv">
                        <span>First Name: </span><input type="text" name="fname"
                            value="<?php echo $result['data']['FirstName']; ?>" readonly="readonly" />
                    </div>

                    <div class="infoinnerdiv">
                        <span>Last Name:</span><input type="text" name="lname"
                            value="<?php echo $result['data']['LastName']; ?>" readonly="readonly" />
                    </div>

                    <div class="infoinnerdiv" style="display:none;"  id="show_email_address" >
                        <span>Email Address</span><input type="text" name="email" id="logged_useremail" value="<?php echo $uemail; ?>"
                            readonly="readonly" />
                    </div>
                    <div class="infoinnerdiv" style="display:none;">
                        <span>role</span><input type="text" name="role" id="logged_user_role" value="<?php echo $role[0]; ?>"
                            readonly="readonly" />
                    </div>


                    <div class="infoinnerdiv">
                        <span>Subscription Number:</span>

                        <select name="mopbileNo" id="lookupSubscriptionNumber" class="customselect"
                            style="width: 100%; margin-left: 0;">

                            <?php foreach ($SubscriptionNumber as $MobileNo) { ?>
                                <option <?php if ($SubscriptionNumber[$service_type_fst_index] == $MobileNo)
                                    echo "selected"; ?>
                                    value="<?php echo $MobileNo; ?>">
                                    <?php echo $MobileNo; ?>
                                </option>
                            <?php } ?>

                        </select>
                    </div>

                    <div class="infoinnerdiv">
                        <span> Wireless Carrier:</span><input type="text" name="carrier_name"
                            value="<?php echo $WirelessCarrier[$service_type_fst_index]; ?>" readonly="readonly" />
                    </div>

                    <div class="infoinnerdiv">
                        <span>Country:</span><input type="text" name="country"
                            value="<?php echo $SubscriptionCountry[$service_type_fst_index]; ?>" readonly="readonly" />
                    </div>

                    <div class="infoinnerdiv">
                        <span>Service Type:</span><input type="text" name="serviceType"
                            value="<?php echo $service_types[$service_type_fst_index]; ?>" readonly="readonly" />
                    </div>

                    <div class="infoinnerdiv">
                        <span>Subscription Type:</span><input type="text" name="subscription_type"
                            value="<?php echo $SubscriptionType[$service_type_fst_index]; ?>" readonly="readonly" />
                    </div>

                    <div class="infoinnerdiv">
                        <span>Business Justification:</span><input type="text" name="businessJustification"
                            value="<?php echo $BusinessJustification[$service_type_fst_index]; ?>" readonly="readonly" />
                    </div>
                </div>

                <div class="clearfix"></div>

                <?php
                if (current_user_can('client_admin')) {
                    $upgradeLink = "/product-category/cadmin/cadmin_upgrade_device/telus_upgrade_device";
                } else if (current_user_can('manager')) {
                    $upgradeLink = "/product-category/manager/manager_upgrade_device/telus_upgrade_device-manager_upgrade_device";
                } else {
                    $upgradeLink = "/product-category/employee/employee_upgrade_device/telus_upgrade_device-employee_upgrade_device";
                }
                ?>

                <input type="hidden" name="api_data" id="api_data"
                    value="<?php echo htmlspecialchars(json_encode($filteredData), ENT_QUOTES, 'UTF-8'); ?>">


                <div class="showResponse"></div>
            </div>
        </div>
    <?php } else { ?>

        <h2 style="text-align:center; color:#8F1402;">Restricted Access – You Are Not Logged In.</h2>
        <p style="text-align:center;">Please log in to access this resource!</p>
        <div id="frm_field_login" class="frm_form_field form-field ">
            <div style="text-align:center;" class="frm_submit">

                <button class="frm_button_submit frm_final_submit" type="submit">Login</button>

            </div>
        </div>

    <?php } ?>


    <?php
}
function formatDate($dateStr)
{
    echo 'Get Param - ' . $dateStr;
    // Convert to DateTime object
    $date = DateTime::createFromFormat('d/m/Y', $dateStr);

    // Get the day, month, and year
    $day = $date->format('j'); // Day without leading zeros
    $month = $date->format('F'); // Full month name
    $year = $date->format('Y'); // Year

    $convertedDate = $day . " " . $month . ", " . $year;
    echo 'Return Date - ' . $convertedDate;
    return $convertedDate;
}

function convert_datetime_to_date($datetime_string)
{

    if ($datetime_string == ' ' || $datetime_string == '') {
        return null;
    } else {
        $datetime_string = str_replace("\s", ',', $datetime_string);
        $datetime_string = str_replace(',,', ',', $datetime_string);
        $datetime_string = str_replace(',', ' ', $datetime_string);

        // Attempt to create a DateTime object from the input string.
        try {
            $datetime = new DateTime($datetime_string);
        } catch (Exception $e) {
            // Handle invalid date/time strings gracefully.
            return 'Invalid Date'; // Or throw an exception, log an error, etc.
        }


        // Format the DateTime object to a date-only string (YYYY-MM-DD).
        return $datetime->format('M d Y');
    }
}

function checkEligibility($ContractExpirationDate)
{
    if ($ContractExpirationDate == ' ' || $ContractExpirationDate == '') {
        return 'Yes';
    } else {
        $ContractExpirationDate = str_replace("\s", ',', $ContractExpirationDate);
        $ContractExpirationDate = str_replace(',,', ',', $ContractExpirationDate);
        $ContractExpirationDate = str_replace(',', ' ', $ContractExpirationDate);

        $date = date('M d Y', strtotime($ContractExpirationDate));
        $currentDate = date('M d Y');

        if ($currentDate <= $date) {
            return 'Yes';
        } else {
            return 'No';
        }
    }
}
?>