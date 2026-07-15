<?php 
$service_type_fst_index = 0;
//Transfer your person number to DXC
if ( $field->form_id == 23) {

    //First Name
   if ($field->id == 680) {
      $field_options['value'] = $result['FirstName'];
   }

   //Last Name
   if ($field->id == 681) {
      $field_options['value'] = $result['LastName'];
   }

   if ($field->id == 1072) {
      $field_options['value'] = $result['EmailAddress'];
   }
   //EDR EmailAddress
   if ($field->id == 1068) {
      $field_options['value'] = $result['EmailAddress'];
   }
	//core id
   if($field->id == 926){
      $field_options['value'] = $result['EmployeeId'];
   }
   //job level
   if($field->id == 927){
      $field_options['value'] = $result['EmployeeSubType'];
   }
   //ee company
    if($field->id == 928){
      $field_options['value'] = $EEcompany[$service_type_fst_index];
   }
   //manager fname
    if($field->id == 929){
      $field_options['value'] = $result['ManagerFirstName'].' '.$result['ManagerLastName'];
   }
   //manager email
    if($field->id == 931){
      $field_options['value'] = $result['ManagerEmailId'];
   }
	//ManagerJobLevel
	 if($field->id == 932){
      $field_options['value'] = $result['ManagerJobLevel'];
   }
   //Carrier
   if($field->id == 945){
       $field_options['type'] = 'select';
      $field_options['options'] = array_unique($WirelessCarrier);
      $field_options['default_value'] = $field_options['options'][$service_type_fst_index];
   }
   //service type 
   if($field->id == 766){
      $field_options['value'] = $service_types[$service_type_fst_index];
   }
   
}


//new item

if ( $field->form_id == 20) {



   //First Name
   if ($field->id == 572) {
      $field_options['value'] = $result['FirstName'];
   }

   //Last Name
   if ($field->id == 573) {
      $field_options['value'] = $result['LastName'];
   }

   if ($field->id == 1063) {
      $field_options['value'] = $result['EmailAddress'];
   }
   //EDR EmailAddress
   if ($field->id == 1059) {
      $field_options['value'] = $result['EmailAddress'];
   }

	
	//core id
   if($field->id == 754){
      $field_options['value'] = $result['EmployeeId'];
   }
   //job level
   if($field->id == 755){
      $field_options['value'] = $result['EmployeeSubType'];
   }
   //ee company
    if($field->id == 756){
      $field_options['value'] = $EEcompany[$service_type_fst_index];
   }
   //manager fname
    if($field->id == 757){
      $field_options['value'] = $result['ManagerFirstName'].' '.$result['ManagerLastName'];
   }
   //manager email
    if($field->id == 758){
      $field_options['value'] = $result['ManagerEmailId'];
   }
	//ManagerJobLevel
	 if($field->id == 759){
      $field_options['value'] = $result['ManagerJobLevel'];
   }
   //Carrier
   if($field->id == 765){
       $field_options['type'] = 'select';
      $field_options['options'] = array_unique($WirelessCarrier);
      $field_options['default_value'] = $field_options['options'][$service_type_fst_index];
   }
   //service type 
   if($field->id == 766){
      $field_options['value'] = $service_types[$service_type_fst_index];
   }

   //Shipping First Name
   if ($field->id == 774) {
      $field_options['value'] = $result['FirstName'];
   }

   //Shipping Last Name
   if ($field->id == 775) {
      $field_options['value'] = $result['LastName'];
   }
   
}
//international travel


if ( $field->form_id == 24) { 
   //First Name   Last Name 
   if ($field->id == 793) {
      $field_options['value'] = array(
         'first' => $result['FirstName'],
         'last' => $result['LastName']
      );
   }
   // EDR EmailAddress
   if ($field->id == 1061) {
      $field_options['value'] = $result['EmailAddress'];
   }
   //user role
    if($field->id == 1014){
      $field_options['value'] = $result['RoleAssignment'];
   }
   if ($field->id == 1065) {
      $field_options['value'] = $result['EmailAddress'];
   }

	//core id
   if($field->id == 797){
      $field_options['value'] = $result['EmployeeId'];
   }
   //job level
   if($field->id == 798){
      $field_options['value'] = $result['EmployeeSubType'];
   }
   //ee company
    if($field->id == 799){
      $field_options['value'] = $EEcompany[$service_type_fst_index];
   }
   //manager fname
    if($field->id == 800){
      $field_options['value'] = $result['ManagerFirstName'].' '.$result['ManagerLastName'];
   }
   //manager email
    if($field->id == 801){
      $field_options['value'] = $result['ManagerEmailId'];
   }
	//ManagerJobLevel
	 if($field->id == 802){
      $field_options['value'] = $result['ManagerJobLevel'];
   }
  
   

   //Wireless Mobile No
   if($field->id == 803){
      $field_options['type'] = 'select';
      $field_options['options'] = array_unique($SubscriptionNumber);
      $field_options['default_value'] = $field_options['options'][$service_type_fst_index];
   }
   
   //Carrier
   if($field->id == 804){
      $field_options['value'] = $WirelessCarrier[$service_type_fst_index];
   }
   //plan country code
   if($field->id == 805){
      $field_options['value'] = $SubCountry[$service_type_fst_index];
   }
   


   


 
 
}

if ( $field->form_id == 19) {  //Replace SIM 

   if($field->id == 267 && current_user_can( 'employee' )){

      $field_options['description'] = "";
   }
   if($field->id == 152 && current_user_can( 'employee' )){

      $field_options['description'] = "";
      $field_options['read_only'] = 1;
   }
  //Fname
  if($field->id == 466){
     
     $field_options['value'] = $result['FirstName'];
     //$field_options['value'] = $result['data']['FirstName'];
  }
  //Lname
  if($field->id == 467){
     
     $field_options['value'] = $result['LastName'];
  }

   // Manager Details
   if ($field->id == 533) {

      $field_options['value'] = $result['ManagerFirstName'];
      
   }        
   if ($field->id == 534) {

         $field_options['value'] = $result['ManagerLastName'];
   }
   if ($field->id == 535) {

         $field_options['value'] = $result['ManagerEmailId'];
   }



   //Wireless Mobile No
   if($field->id == 470){
      $field_options['type'] = 'select';
      $field_options['options'] = array_unique($SubscriptionNumber);
      $field_options['default_value'] = $field_options['options'][$service_type_fst_index];
   }

   //cost centre
  if($field->id == 468){
         
   $field_options['value'] = $LOSCostCentre[$service_type_fst_index];
  }

   //Carrier
   if($field->id == 469){
      $field_options['value'] = $WirelessCarrier[$service_type_fst_index];
   }


 
 
}

if ( $field->form_id == 11) {  //Enroll Personal Device

         if($field->id == 267 && current_user_can( 'employee' )){

            $field_options['description'] = "";
         }
         if($field->id == 152 && current_user_can( 'employee' )){

            $field_options['description'] = "";
            $field_options['read_only'] = 1;
         }
        //Fname
        if($field->id == 150){
           
           $field_options['value'] = $result['FirstName'];
           //$field_options['value'] = $result['data']['FirstName'];
        }
        //Lname
        if($field->id == 151){
           
           $field_options['value'] = $result['LastName'];
        }

         //Current Cost Centre
         if($field->id == 301){
           
            $field_options['value'] = $result['CostCentre'];
         }
       
        //Cost Center List

        if($field->id == 302){
			$field_options['type'] = "select";
             $field_options['options'] = []; // Initialize options array

					// Add the search placeholder option
					$field_options['options'][] = [
						'value' => '',
						'label' => '',
					];

					
		   }
      //   if($field->id == 302){
           
      //      //$field_options['options'] = array('option1','option2');
      //      $field_options['options'] = !empty($result['BillableCostCentre'])?array_unique(explode(',',$result['BillableCostCentre'])):[];
            
      //      //$field_options['options'] = $result['CostCentre'];
      //   }
       
       
}


if ( $field->form_id == 10) {  //Change Cost Centre

         
         if($field->id == 264 && current_user_can( 'employee' )){

            $field_options['description'] = "";
         }
         if($field->id == 139 && current_user_can( 'employee' )){

            $field_options['description'] = "";
            $field_options['read_only'] = 1;
         }
        //Fname
        if($field->id == 137){
           
           $field_options['value'] = $result['FirstName'];
           //$field_options['value'] = $result['data']['FirstName'];
        }
        //Lname
        if($field->id == 138){
           
           $field_options['value'] = $result['LastName'];
        }
        //Current Cost Centre
        if($field->id == 291){
           
            //$field_options['value'] = $result['CostCentre'];
            $field_options['value'] = $LOSCostCentre[$service_type_fst_index];
         }
        //Cost Center List
     
           


        if($field->id == 298){
			$field_options['type'] = "select";
             $field_options['options'] = []; // Initialize options array

					// Add the search placeholder option
					$field_options['options'][] = [
						'value' => '',
						'label' => '',
					];

					
		   }
         //Remove cost center search for Form Change Cost Centre for Current Cost Centre
	 // if($field->id == 291){
           //  $field_options['type'] = "select";
               //  $field_options['options'] = []; // Initialize options array
   
                  // Add the search placeholder option
                //   $field_options['options'][] = [
                 //    'value' => '',
                 //    'label' => '',
                 // ];
   
                  
      //   }
        //Carrier
        if($field->id == 141){
           $field_options['value'] = $WirelessCarrier[$service_type_fst_index];
        }
         //Wireless Mobile No
        if($field->id == 142){
            $field_options['type'] = 'select';
           // $field_options['options'] = array('option1','option2');
           $field_options['options'] = array_unique($SubscriptionNumber);
            $field_options['default_value'] = $field_options['options'][$service_type_fst_index];
        }
        
        //Device Model
       if($field->id == 265){
           $field_options['value'] = $DeviceModel[$service_type_fst_index];
        }
       //Subscription Status
        if($field->id == 266){
           
          $field_options['value'] = $CarrierStatus[$service_type_fst_index];
        }

        if($field->id == 290){ // added by apu
           // Keep only the required keys
       $filteredData = array_intersect_key($result, array_flip(['DeviceModel', 'CarrierStatus', 'WirelessCarrier', 'ContractExpirationDate', 'LOSCostCentre']));
           $field_options['value'] = json_encode($filteredData); // complete result in json
        }

     
       
}

if ( $field->form_id == 15) {  //Return Device

   if($field->id == 275 && current_user_can( 'employee' )){

      $field_options['description'] = "";
   }
   if($field->id == 204 && current_user_can( 'employee' )){

      $field_options['description'] = "";
      $field_options['read_only'] = 1;
   }
   //Fname
   if($field->id == 202){
      
      $field_options['value'] = $result['FirstName'];
      
   }
   //Lname
   if($field->id == 203){
      
      $field_options['value'] = $result['LastName'];
   }

   
   
}
//Replace existing SIM
if ( $field->form_id == 5) {  
//Activate Existing Corporate Device
//First Name
if ($field->id == 66) {
      $field_options['value'] = $result['FirstName'];
}

//Last Name
if ($field->id == 67) {
      $field_options['value'] = $result['LastName'];
}
//Edr EmailAddress
if ($field->id == 1064) {
      $field_options['value'] = $result['EmailAddress'];
}
if ($field->id == 1068) {
      $field_options['value'] = $result['EmailAddress'];
}
// job role
  if($field->id == 1020){
      $field_options['value'] = $result['RoleAssignment'];
   }

  //core id
   if($field->id == 833){
      $field_options['value'] = $result['EmployeeId'];
   }
   //job level
   if($field->id == 834){
      $field_options['value'] = $result['EmployeeSubType'];
   }
   //ee company
    if($field->id == 835){
      $field_options['value'] = $EEcompany[$service_type_fst_index];
   }
   //manager fname
    if($field->id == 836){
      $field_options['value'] = $result['ManagerFirstName'].' '.$result['ManagerLastName'];
   }
   //manager email
    if($field->id == 837){
      $field_options['value'] = $result['ManagerEmailId'];
   }
	//ManagerJobLevel
	 if($field->id == 838){
      $field_options['value'] = $result['ManagerJobLevel'];
   }
   //subscription Number
   if($field->id == 936){
       $field_options['type'] = 'select';
      $field_options['options'] = array_unique($SubscriptionNumber);
      $field_options['default_value'] = $field_options['options'][$service_type_fst_index];
   }
   
   //Carrier
   if($field->id == 981){
      $field_options['value'] = $WirelessCarrier[$service_type_fst_index];
   }
   //Plan Country code
   if($field->id == 841){
      $field_options['value'] = $SubCountry[$service_type_fst_index];
   }
   //service type 
   if($field->id == 844){
      $field_options['value'] = $service_types[$service_type_fst_index];
   }



   /*if($field->id == 249 && current_user_can( 'employee' )){

      $field_options['description'] = "";
   }
   if($field->id == 68 && current_user_can( 'employee' )){

      $field_options['description'] = "";
      $field_options['read_only'] = 1;
   }
   //Fname
   if($field->id == 66){
      
      $field_options['value'] = $result['FirstName'];
      
   }
   //Lname
   if($field->id == 67){
      
      $field_options['value'] = $result['LastName'];
   }

      //Current Cost Centre
   if($field->id == 294){
         
      $field_options['value'] = $result['CostCentre'];
   }
   
   //Cost Center List
   // if($field->id == 295){
      
   //   //$field_options['options'] = array('option1','option2');
   //   $field_options['options'] = !empty($result['BillableCostCentre'])?array_unique(explode(',',$result['BillableCostCentre'])):[];
      
      
   // }

   if($field->id == 295){
      $field_options['type'] = "select";
            $field_options['options'] = []; // Initialize options array

            // Add the search placeholder option
            $field_options['options'][] = [
               'value' => '',
               'label' => '',
            ];

            
      }*/

   
}
//Change Switch Device (Spare Device)
if ( $field->form_id == 18) {  

   //First Name
   if ($field->id == 428) {
      $field_options['value'] = $result['FirstName'];
   }

   //Last Name
   if ($field->id == 429) {
      $field_options['value'] = $result['LastName'];
   }
   //EDR EmailAddress
   if ($field->id == 1067) {
      $field_options['value'] = $result['EmailAddress'];
   }
    if ($field->id == 1071) {
      $field_options['value'] = $result['EmailAddress'];
   }


   //role
   if($field->id == 1026){
      $field_options['value'] = $result['RoleAssignment'];
   }

  //core id
   if($field->id == 908){
      $field_options['value'] = $result['EmployeeId'];
   }
   //job level
   if($field->id == 909){
      $field_options['value'] = $result['EmployeeSubType'];
   }
   //ee company
    if($field->id == 910){
      $field_options['value'] = $EEcompany[$service_type_fst_index];
   }
   //manager fname
    if($field->id == 983){
      $field_options['value'] = $result['ManagerFirstName'].' '.$result['ManagerLastName'];
   }
   //manager email
    if($field->id == 984){
      $field_options['value'] = $result['ManagerEmailId'];
   }
	//ManagerJobLevel
	 if($field->id == 985){
      $field_options['value'] = $result['ManagerJobLevel'];
   }
    //SubscriptionNumber
   if($field->id == 912){
       $field_options['type'] = 'select';
      $field_options['options'] = array_unique($SubscriptionNumber);
      $field_options['default_value'] = $field_options['options'][$service_type_fst_index];
   }
   //Carrier
   if($field->id == 920){
	   $field_options['value'] = $WirelessCarrier[$service_type_fst_index];
      
   }
   //plan country code 
   if($field->id == 914){
      $field_options['value'] = $SubCountry[$service_type_fst_index];
   }



   /*if($field->id == 425 && current_user_can( 'employee' )){

      $field_options['description'] = "";
   }
   if($field->id == 424 && current_user_can( 'employee' )){

      $field_options['description'] = "";
      $field_options['read_only'] = 1;
   }
   //Fname
   if($field->id == 428){
      
      $field_options['value'] = $result['FirstName'];
      
   }
   //Lname
   if($field->id == 429){
      
      $field_options['value'] = $result['LastName'];
   }

   // Manager Details
   if ($field->id == 513) {

      $field_options['value'] = $result['ManagerFirstName'];
      
   }        
   if ($field->id == 514) {

         $field_options['value'] = $result['ManagerLastName'];
   }
   if ($field->id == 515) {

         $field_options['value'] = $result['ManagerEmailId'];
   }

    //Wireless Mobile No
    if($field->id == 452){
      $field_options['type'] = 'select';
      $field_options['options'] = array_unique($SubscriptionNumber);
      $field_options['default_value'] = $field_options['options'][$service_type_fst_index];
   }

    //Wireless Mobile No second user
    if($field->id == 490){
      $field_options['type'] = 'select';
     
      $field_options['default_value'] = "";
   }

    //Carrier
   if($field->id == 451){
      $field_options['value'] = $WirelessCarrier[$service_type_fst_index];
   }

      //Current Cost Centre
   if($field->id == 430){
         
      $field_options['value'] = $LOSCostCentre[$service_type_fst_index];
   }

   if($field->id == 410){
      $field_options['type'] = "select";
            $field_options['options'] = []; // Initialize options array

            // Add the search placeholder option
            $field_options['options'][] = [
               'value' => '',
               'label' => '',
            ];

            
   }


   

   if($field->id == 308){
      $field_options['type'] = "select";
            $field_options['options'] = []; // Initialize options array

            // Add the search placeholder option
            $field_options['options'][] = [
               'value' => '',
               'label' => '',
            ];

            
   }

    //Device Model
	if($field->id == 272){
         $field_options['value'] = $DeviceModel[$service_type_fst_index];
   }
   //Subscription Status
   if($field->id == 273){
      
        $field_options['value'] = $CarrierStatus[$service_type_fst_index];
   }

   if($field->id == 440){ // added by apu
      // Keep only the required keys
      $filteredData = array_intersect_key($result, array_flip(['DeviceModel', 'CarrierStatus', 'WirelessCarrier', 'ContractExpirationDate', 'LOSCostCentre']));
      $field_options['value'] = json_encode($filteredData); // complete result in json
   }*/

   
   
}
//Transfer Corporate Device to Personal Account Request
//Transfer your DXC mobile subscription to personal account

if ( $field->form_id == 13) {  


   //First Name
   if ($field->id == 176) {
      $field_options['value'] = $result['FirstName'];
   }

   //Last Name
   if ($field->id == 177) {
      $field_options['value'] = $result['LastName'];
   }
   //EDR EmailAddress
   if ($field->id == 1063) {
      $field_options['value'] = $result['EmailAddress'];
   }
   if ($field->id == 1067) {
      $field_options['value'] = $result['EmailAddress'];
   }
   //role
   if($field->id == 1018){
      //$field_options['value'] = $result['RoleAssignment'];
      $field_options['value'] = $result['RoleName'][$service_type_fst_index];  
      $user = wp_get_current_user();
      if ( in_array( 'client_admin', (array) $user->roles ) ) {
         $field_options['value'] = "1234567890";
      } 
   }
//core id
   if($field->id == 823){
      $field_options['value'] = $result['EmployeeId'];
   }
   //job level
   if($field->id == 824){
      $field_options['value'] = $result['EmployeeSubType'];
   }
   //ee company
    if($field->id == 825){
      $field_options['value'] = $EEcompany[$service_type_fst_index];
   }
   //manager fname
    if($field->id == 826){
      $field_options['value'] = $result['ManagerFirstName'].' '.$result['ManagerLastName'];
   }
   //manager email
    if($field->id == 827){
      $field_options['value'] = $result['ManagerEmailId'];
   }
	//ManagerJobLevel
	 if($field->id == 828){
      $field_options['value'] = $result['ManagerJobLevel'];
   }
   //subscription Number
   if($field->id == 917){
       $field_options['type'] = 'select';
      $field_options['options'] = array_unique($SubscriptionNumber);
      $field_options['default_value'] = $field_options['options'][$service_type_fst_index];
   }
   //Carrier
   if($field->id == 982){
	   $field_options['value'] = $WirelessCarrier[$service_type_fst_index];
   }
   //service type 
   /*if($field->id == 818){
      $field_options['value'] = $service_types[$service_type_fst_index];
   }*/
   //plan country code
   if($field->id == 180){
      $field_options['value'] = $SubCountry[$service_type_fst_index];
   }

   /*if($field->id == 271 && current_user_can( 'employee' )){

      //$field_options['description'] = "";
   }
   if($field->id == 178 && current_user_can( 'employee' )){

      //$field_options['description'] = "";
      //$field_options['read_only'] = 1;
   }
   //Fname
   if($field->id == 176){
      
      $field_options['value'] = $result['FirstName'];
      
   }
   //Lname
   if($field->id == 177){
      
      $field_options['value'] = $result['LastName'];
   }

    //Wireless Mobile No
    if($field->id == 181){
      $field_options['type'] = 'select';
      $field_options['options'] = array_unique($SubscriptionNumber);
      $field_options['default_value'] = $field_options['options'][$service_type_fst_index];
   }

    //Carrier
   if($field->id == 180){
      $field_options['value'] = $WirelessCarrier[$service_type_fst_index];
   }

      //Current Cost Centre
   if($field->id == 307){
         
      $field_options['value'] = $LOSCostCentre[$service_type_fst_index];
   }

   if($field->id == 410){
      $field_options['type'] = "select";
            $field_options['options'] = []; // Initialize options array

            // Add the search placeholder option
            $field_options['options'][] = [
               'value' => '',
               'label' => '',
            ];

            
   }


   

   if($field->id == 308){
      $field_options['type'] = "select";
            $field_options['options'] = []; // Initialize options array

            // Add the search placeholder option
            $field_options['options'][] = [
               'value' => '',
               'label' => '',
            ];

            
   }

    //Device Model
	if($field->id == 272){
         $field_options['value'] = $DeviceModel[$service_type_fst_index];
   }
   //Subscription Status
   if($field->id == 273){
      
        $field_options['value'] = $CarrierStatus[$service_type_fst_index];
   }

   if($field->id == 311){ // added by apu
      // Keep only the required keys
      $filteredData = array_intersect_key($result, array_flip(['DeviceModel', 'CarrierStatus', 'WirelessCarrier', 'ContractExpirationDate', 'LOSCostCentre']));
      $field_options['value'] = json_encode($filteredData); // complete result in json
   }*/

   
   
}

if ( $field->form_id == 17) {  //Transfer Corporate Device to Personal Account Request
   //Fname
   if($field->id == 335){
      
      $field_options['value'] = $result['FirstName'];
      
   }
   //Lname
   if($field->id == 336){
      
      $field_options['value'] = $result['LastName'];
   }

    //Wireless Mobile No
    if($field->id == 338){
      $field_options['type'] = 'select';
      $field_options['options'] = array_unique($SubscriptionNumber);
      $field_options['default_value'] = $field_options['options'][$service_type_fst_index];
   }

    //Carrier
   if($field->id == 337){
      $field_options['value'] = $WirelessCarrier[$service_type_fst_index];
   }

      //Current Cost Centre
   if($field->id == 341){
         
      $field_options['value'] = $result['CostCentre'];
   }


   

   if($field->id == 342){
      $field_options['type'] = "select";
            $field_options['options'] = []; // Initialize options array

            // Add the search placeholder option
            $field_options['options'][] = [
               'value' => '',
               'label' => '',
            ];

            
   }

   

   if($field->id == 347){ // added by apu
      // Keep only the required keys
      $filteredData = array_intersect_key($result, array_flip(['DeviceModel', 'CarrierStatus', 'WirelessCarrier', 'ContractExpirationDate', 'LOSCostCentre']));
      $field_options['value'] = json_encode($filteredData); // complete result in json
   }

   
   
}


if ( $field->form_id == 7) {  //Temporary Suspension Request

   if($field->id == 254 && current_user_can( 'employee' )){

      //$field_options['description'] = "";
   }
   if($field->id == 100 && current_user_can( 'employee' )){

      //$field_options['description'] = "";
      //$field_options['read_only'] = 1;
   }
   //Fname
   if($field->id == 98){
      
      $field_options['value'] = $result['FirstName'];
      
   }
   //Lname
   if($field->id == 99){
      
      $field_options['value'] = $result['LastName'];
   }

   // Manager Details
   if ($field->id == 529) {

      $field_options['value'] = $result['ManagerFirstName'];
      
   }        
   if ($field->id == 530) {

         $field_options['value'] = $result['ManagerLastName'];
   }
   if ($field->id == 531) {

         $field_options['value'] = $result['ManagerEmailId'];
   }

    //Wireless Mobile No
    if($field->id == 103){
      $field_options['type'] = 'select';
      $field_options['options'] = array_unique($SubscriptionNumber);
      $field_options['default_value'] = $field_options['options'][$service_type_fst_index];
   }

    //Carrier
   if($field->id == 102){
      $field_options['value'] = $WirelessCarrier[$service_type_fst_index];
   }

      //Current Cost Centre
   if($field->id == 305){
         
      $field_options['value'] = $LOSCostCentre[$service_type_fst_index];
   }


   

   if($field->id == 306){
      $field_options['type'] = "select";
            $field_options['options'] = []; // Initialize options array

            // Add the search placeholder option
            $field_options['options'][] = [
               'value' => '',
               'label' => '',
            ];

            
   }

    //Device Model
	if($field->id == 256){
         $field_options['value'] = $DeviceModel[$service_type_fst_index];
   }
   //Subscription Status
   if($field->id == 252){
      
        $field_options['value'] = $CarrierStatus[$service_type_fst_index];
   }

   if($field->id == 312){ // added by apu
      // Keep only the required keys
      $filteredData = array_intersect_key($result, array_flip(['DeviceModel', 'CarrierStatus', 'WirelessCarrier', 'ContractExpirationDate', 'LOSCostCentre']));
      $field_options['value'] = json_encode($filteredData); // complete result in json
   }

   
   
}

//Unsuspend a Line of Service
if ( $field->form_id == 6) {  

 //First Name
   if ($field->id == 85) {
      $field_options['value'] = $result['FirstName'];
   }

   //Last Name
   if ($field->id == 86) {
      $field_options['value'] = $result['LastName'];
   }
   if ($field->id == 1070) {
      $field_options['value'] = $result['EmailAddress'];
   }
   //role
   if($field->id == 1024){
      $field_options['value'] = $result['RoleAssignment'];
   }

//core id
   if($field->id == 889){
      $field_options['value'] = $result['EmployeeId'];
   }
   //job level
   if($field->id == 890){
      $field_options['value'] = $result['EmployeeSubType'];
   }
   //ee company
    if($field->id == 891){
      $field_options['value'] = $EEcompany[$service_type_fst_index];
   }
   //manager fname
    if($field->id == 892){
      $field_options['value'] = $result['ManagerFirstName'].' '.$result['ManagerLastName'];
   }
   //manager email
    if($field->id == 893){
      $field_options['value'] = $result['ManagerEmailId'];
   }
	//ManagerJobLevel
	 if($field->id == 894){
      $field_options['value'] = $result['ManagerJobLevel'];
   }
   //Carrier
   if($field->id == 901){
       $field_options['type'] = 'select';
      $field_options['options'] = array_unique($WirelessCarrier);
      $field_options['default_value'] = $field_options['options'][$service_type_fst_index];
   }
   

   /*if($field->id == 253 && current_user_can( 'employee' )){

      //$field_options['description'] = "";
   }
   if($field->id == 87 && current_user_can( 'employee' )){

      //$field_options['description'] = "";
      //$field_options['read_only'] = 1;
   }
   //Fname
   if($field->id == 85){
      
      $field_options['value'] = $result['FirstName'];
      
   }
   //Lname
   if($field->id == 86){
      
      $field_options['value'] = $result['LastName'];
   }

   // Manager Details
   if ($field->id == 525) {

      $field_options['value'] = $result['ManagerFirstName'];
      
   }        
   if ($field->id == 526) {

         $field_options['value'] = $result['ManagerLastName'];
   }
   if ($field->id == 527) {

         $field_options['value'] = $result['ManagerEmailId'];
   }

    //Wireless Mobile No
    if($field->id == 90){
      $field_options['type'] = 'select';
      $field_options['options'] = array_unique($SubscriptionNumber);
      $field_options['default_value'] = $field_options['options'][$service_type_fst_index];
   }

    //Carrier
   if($field->id == 89){
      $field_options['value'] = $WirelessCarrier[$service_type_fst_index];
   }

      //Current Cost Centre
   if($field->id == 309){
         
      $field_options['value'] = $result['CostCentre'];
   }


   

   if($field->id == 310){
      $field_options['type'] = "select";
            $field_options['options'] = []; // Initialize options array

            // Add the search placeholder option
            $field_options['options'][] = [
               'value' => '',
               'label' => '',
            ];

            
   }

    //Device Model
	if($field->id == 255){
         $field_options['value'] = $DeviceModel[$service_type_fst_index];
   }
   //Subscription Status
   if($field->id == 250){
      
        $field_options['value'] = $CarrierStatus[$service_type_fst_index];
   }

   if($field->id == 313){ // added by apu
      // Keep only the required keys
      $filteredData = array_intersect_key($result, array_flip(['DeviceModel', 'CarrierStatus', 'WirelessCarrier', 'ContractExpirationDate', 'LOSCostCentre']));
      $field_options['value'] = json_encode($filteredData); // complete result in json
   }*/

   
   
}
//Change My Mobile Number

if ( $field->form_id == 12) {  

   //First Name
   if ($field->id == 163) {
      $field_options['value'] = $result['FirstName'];
   }

   //Last Name
   if ($field->id == 164) {
      $field_options['value'] = $result['LastName'];
   }
   //EDR EmailAddress
   if ($field->id == 1065) {
      $field_options['value'] = $result['EmailAddress'];
      
   }
   if ($field->id == 1069) {
      $field_options['value'] = $result['EmailAddress'];
      
   }
   //role 1022
    if($field->id == 1022){
     // $field_options['value'] = $result['RoleAssignment'];
      $field_options['value'] = $result['RoleName'][$service_type_fst_index];  
      $user = wp_get_current_user();
      if ( in_array( 'client_admin', (array) $user->roles ) ) {
         $field_options['value'] = "1234567890";
      } 
   }

	//core id
   if($field->id == 875){
      $field_options['value'] = $result['EmployeeId'];
   }
   //job level
   if($field->id == 876){
      $field_options['value'] = $result['EmployeeSubType'];
   }
   //ee company
    if($field->id == 877){
      $field_options['value'] = $EEcompany[$service_type_fst_index];
   }
   //manager fname
    if($field->id == 878){
      $field_options['value'] = $result['ManagerFirstName'].' '.$result['ManagerLastName'];
   }
   //manager email
    if($field->id == 879){
      $field_options['value'] = $result['ManagerEmailId'];
   }
	//ManagerJobLevel
	 if($field->id == 880){
      $field_options['value'] = $result['ManagerJobLevel'];
   }
    //Carrier
   if($field->id == 989){
      $field_options['value'] = $WirelessCarrier[$service_type_fst_index];
   }
   //subscription Number
    if($field->id == 881){
       $field_options['type'] = 'select';
      $field_options['options'] = array_unique($SubscriptionNumber);
      $field_options['default_value'] = $field_options['options'][$service_type_fst_index];
   }
   
   //Carrier
   if($field->id == 882){
	    $field_options['value'] = $WirelessCarrier[$service_type_fst_index];
       
   }
   //plan country code
   if($field->id == 167){
	    $field_options['value'] = $SubCountry[$service_type_fst_index];
       
   }
   
   //subscription type
    if($field->id == 168){
       $field_options['type'] = 'select';
      $field_options['options'] = array_unique($SubscriptionType);
      $field_options['default_value'] = $field_options['options'][$service_type_fst_index];
   }


   /*if($field->id == 268 && current_user_can( 'employee' )){

      //$field_options['description'] = "";
   }
   if($field->id == 165 && current_user_can( 'employee' )){

      //$field_options['description'] = "";
      //$field_options['read_only'] = 1;
   }
   //Fname
   if($field->id == 163){
      
      $field_options['value'] = $result['FirstName'];
      
   }
   //Lname
   if($field->id == 164){
      
      $field_options['value'] = $result['LastName'];
   }

   // Manager Details
   if ($field->id == 521) {

      $field_options['value'] = $result['ManagerFirstName'];
      
   }        
   if ($field->id == 522) {

         $field_options['value'] = $result['ManagerLastName'];
   }
   if ($field->id == 523) {

         $field_options['value'] = $result['ManagerEmailId'];
   }

    //Wireless Mobile No
    if($field->id == 168){
      $field_options['type'] = 'select';
      $field_options['options'] = array_unique($SubscriptionNumber);
      $field_options['default_value'] = $field_options['options'][$service_type_fst_index];
   }

    //Carrier
   if($field->id == 167){
      $field_options['value'] = $WirelessCarrier[$service_type_fst_index];
   }

      //Current Cost Centre
   if($field->id == 299){
         
      $field_options['value'] = $result['CostCentre'];
   }


   

   if($field->id == 300){
      $field_options['type'] = "select";
            $field_options['options'] = []; // Initialize options array

            // Add the search placeholder option
            $field_options['options'][] = [
               'value' => '',
               'label' => '',
            ];

            
   }

    //Device Model
	if($field->id == 269){
         $field_options['value'] = $DeviceModel[$service_type_fst_index];
   }
   //Subscription Status
   if($field->id == 270){
      
        $field_options['value'] = $CarrierStatus[$service_type_fst_index];
   }

   if($field->id == 314){ // added by apu
      // Keep only the required keys
      $filteredData = array_intersect_key($result, array_flip(['DeviceModel', 'CarrierStatus', 'WirelessCarrier', 'ContractExpirationDate', 'LOSCostCentre']));
      $field_options['value'] = json_encode($filteredData); // complete result in json
   }*/

   
   
}
//Reassign Device to Another User Request
if ( $field->form_id == 9) {  

   //First Name
   if ($field->id == 124) {
      $field_options['value'] = $result['FirstName'];
   }

   //Last Name
   if ($field->id == 125) {
      $field_options['value'] = $result['LastName'];
   }
    //EmailAddress
   if ($field->id == 1069) {
      $field_options['value'] = $result['EmailAddress'];
   }
   if ($field->id == 1073) {
      $field_options['value'] = $result['EmailAddress'];
   }

   //role id
   if($field->id == 1028){
      $field_options['value'] = $result['RoleAssignment'];
   }
//core id
   if($field->id == 967){
      $field_options['value'] = $result['EmployeeId'];
   }
   //job level
   if($field->id == 968){
      $field_options['value'] = $result['EmployeeSubType'];
   }
   //ee company
    if($field->id == 969){
      $field_options['value'] = $EEcompany[$service_type_fst_index];
   }
   //manager fname
    if($field->id == 970){
      $field_options['value'] = $result['ManagerFirstName'].' '.$result['ManagerLastName'];
   }
   //manager email
    if($field->id == 971){
      $field_options['value'] = $result['ManagerEmailId'];
   }
	//ManagerJobLevel
	 if($field->id == 972){
      $field_options['value'] = $result['ManagerJobLevel'];
   }
   //SubscriptionNumber
   if($field->id == 973){
       $field_options['type'] = 'select';
      $field_options['options'] = array_unique($SubscriptionNumber);
      $field_options['default_value'] = $field_options['options'][$service_type_fst_index];
   }
  
   //plan country code
   if($field->id == 975){
      $field_options['value'] = $SubCountry[$service_type_fst_index];
   }
    


   /*if($field->id == 262 && current_user_can( 'employee' )){

      $field_options['description'] = "";
   }
   if($field->id == 126 && current_user_can( 'employee' )){

      $field_options['description'] = "";
      $field_options['read_only'] = 1;
   }
   //Fname
   if($field->id == 124){
      
      $field_options['value'] = $result['FirstName'];
      
   }
   //Lname
   if($field->id == 125){
      
      $field_options['value'] = $result['LastName'];
   }

   // Manager Details
      if ($field->id == 500) {

         $field_options['value'] = $result['ManagerFirstName'];
         
      }        
      if ($field->id == 501) {

            $field_options['value'] = $result['ManagerLastName'];
      }
      if ($field->id == 502) {

            $field_options['value'] = $result['ManagerEmailId'];
      }

    //Wireless Mobile No
    if($field->id == 129){
      $field_options['type'] = 'select';
      $field_options['options'] = array_unique($SubscriptionNumber);
      $field_options['default_value'] = $field_options['options'][$service_type_fst_index];
   }

    //Carrier
   if($field->id == 128){
      $field_options['value'] = $WirelessCarrier[$service_type_fst_index];
   }

      //Current Cost Centre
   if($field->id == 303){
         
      $field_options['value'] = $LOSCostCentre[$service_type_fst_index];
   }


   

   if($field->id == 304){
      $field_options['type'] = "select";
            $field_options['options'] = []; // Initialize options array

            // Add the search placeholder option
            $field_options['options'][] = [
               'value' => '',
               'label' => '',
            ];

            
   }

    //Device Model
	if($field->id == 260){
         $field_options['value'] = $DeviceModel[$service_type_fst_index];
   }
   //Subscription Status
   if($field->id == 261){
      
        $field_options['value'] = $CarrierStatus[$service_type_fst_index];
   }

   if($field->id == 378){ // added by apu
      // Keep only the required keys
      $filteredData = array_intersect_key($result, array_flip(['DeviceModel', 'CarrierStatus', 'WirelessCarrier', 'ContractExpirationDate', 'LOSCostCentre']));
      $field_options['value'] = json_encode($filteredData); // complete result in json
   }*/

   
   
}
//Cancel a mobile subscription

if ( $field->form_id == 16) {  //Cancel a Wireless Contract Request

   //First Name
   if ($field->id == 215) {
      $field_options['value'] = $result['FirstName'];
   }
   //Last Name
   if ($field->id == 216) {
      $field_options['value'] = $result['LastName'];
   }
   if ($field->id == 1062) {
      $field_options['value'] = $result['EmailAddress'];
   }
   if ($field->id == 1066) {
      $field_options['value'] = $result['EmailAddress'];
   }
   //logged in user role
   if($field->id == 1015){
      //$field_options['value'] = $result['RoleAssignment'];
      $field_options['value'] = $result['RoleName'][$service_type_fst_index];  
      $user = wp_get_current_user();
      if ( in_array( 'client_admin', (array) $user->roles ) ) {
         $field_options['value'] = "1234567890";
      } 
      
         
        //$field_options['value'] = $result['RoleName'][$service_type_fst_index];
   }
   //core id
   if($field->id == 812){
      $field_options['value'] = $result['EmployeeId'];
   }
   //job level
   if($field->id == 813){
      $field_options['value'] = $result['EmployeeSubType'];
   }
   //ee company
    if($field->id == 814){
      $field_options['value'] = $EEcompany[$service_type_fst_index];
   }
   //manager fname
    if($field->id == 815){
      $field_options['value'] = $result['ManagerFirstName'].' '.$result['ManagerLastName'];
   }
   //manager email
    if($field->id == 816){
      $field_options['value'] = $result['ManagerEmailId'];
   }
	//ManagerJobLevel
	 if($field->id == 817){
      $field_options['value'] = $result['ManagerJobLevel'];
   }
   //subscription Number
   if($field->id == 979){
       $field_options['type'] = 'select';
      $field_options['options'] = array_unique($SubscriptionNumber);
      $field_options['default_value'] = $field_options['options'][$service_type_fst_index];
   }
   //Carrier
   if($field->id == 219){
	   $field_options['value'] = $WirelessCarrier[$service_type_fst_index];
   }
   //service type 
   if($field->id == 818){
      $field_options['value'] = $service_types[$service_type_fst_index];
   }
   //plan country code
   if($field->id == 1030){
      //$servicetypec = explode(',', $result['SubscriptionCountry']);
      $servicetypec = explode(',', $result['Country']);
      $field_options['value'] = $servicetypec[0];
   }

  /* if($field->id == 257 && current_user_can( 'employee' )){

      //$field_options['description'] = "";
   }
   if($field->id == 217 && current_user_can( 'employee' )){

      //$field_options['description'] = "";
      //$field_options['read_only'] = 1;
   }
   //Fname
   if($field->id == 215){
      
      $field_options['value'] = $result['FirstName'];
      
   }
   //Lname
   if($field->id == 216){
      
      $field_options['value'] = $result['LastName'];
   }

    // Manager Details
    if ($field->id == 509) {

      $field_options['value'] = $result['ManagerFirstName'];
      
   }        
   if ($field->id == 510) {

         $field_options['value'] = $result['ManagerLastName'];
   }
   if ($field->id == 511) {

         $field_options['value'] = $result['ManagerEmailId'];
   }

    //Wireless Mobile No
    if($field->id == 220){
      $field_options['type'] = 'select';
      $field_options['options'] = array_unique($SubscriptionNumber);
      $field_options['default_value'] = $field_options['options'][$service_type_fst_index];
   }

    //Carrier
   if($field->id == 219){
      $field_options['value'] = $WirelessCarrier[$service_type_fst_index];
   }

      //Current Cost Centre
   if($field->id == 296){
         
      $field_options['value'] = $LOSCostCentre[$service_type_fst_index];
   }


   

   if($field->id == 297){
      $field_options['type'] = "select";
            $field_options['options'] = []; // Initialize options array

            // Add the search placeholder option
            $field_options['options'][] = [
               'value' => '',
               'label' => '',
            ];

            
   }

   if($field->id == 400){
      $field_options['value'] = $ContractExpirationDate[$service_type_fst_index] != ' ' ?  $ContractExpirationDate[$service_type_fst_index] : 'Yes';
   }


 

    //Device Model
	if($field->id == 258){
         $field_options['value'] = $DeviceModel[$service_type_fst_index];
   }
   //Subscription Status
   if($field->id == 259){
      
        $field_options['value'] = $CarrierStatus[$service_type_fst_index];
   }

   if($field->id == 380){ // added by apu
      // Keep only the required keys
      $filteredData = array_intersect_key($result, array_flip(['DeviceModel', 'CarrierStatus', 'WirelessCarrier', 'ContractExpirationDate', 'LOSCostCentre']));
      $field_options['value'] = json_encode($filteredData); // complete result in json
   }*/

   
   
}



   ?>