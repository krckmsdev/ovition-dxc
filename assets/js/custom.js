var $ = jQuery;
var ajaxurl = ajax_object.ajaxurl;
import { LoadModule } from "./inc/helper.js";
LoadModule($);
/*
 *
 */

async function updateText() {
  await new Promise((resolve) => setTimeout(resolve, 1000)); // wait 2 seconds
  $(".fs_thread_name").text("Request Details");
}
jQuery(document).ready(function () {
	
  //replace sim form
  //field_35yo6 field_8noej

  var serviceType = $("#field_jq1th").val();
  if (serviceType === "Smartphone Voice+Data" ||  serviceType === "Mobile voice/data") {
    $("#frm_field_845_container").show();
    $("#frm_field_848_container").show();
  } else {
    $("#frm_field_845_container").hide();
    $("#frm_field_848_container").hide(); 
  }
    if (serviceType === "Data Only") {
      $("#frm_field_1047_container").show();
    }else {
      $("#frm_field_1047_container").hide();
    }

  // get value from cdata
  if (window.wcpa_front) {
    // 2. Access the data directly as a standard JavaScript object.
    const userRole = window.wcpa_front.user_roles;

    // 3. Use the data in your jQuery logic
    $("#field_m1l5r").val(userRole);

    console.log(userRole);
  }

  function checkEDRFields() {
      let hasValue = false;
      $("#field_kucjq").hide();
      $(".tmsp_county_hidden").hide();
      

      $("[id^='field_edr']").each(function () {
          if ($(this).val().length > 0) {
              hasValue = true;
              return false; // break loop
          }
      });

      var formID = $("[name='form_id']").val();
    

      if(formID == "24" || formID == "13"){
        
        if(formID == "24"){
          
          var subType = $("#field_kucjq").val();

            if ((subType < 1 || subType > 6) && subType != 0) {

               $('p.joberror').show();
               $(".ibtr_submit").hide();
               $(".showTDRerror").hide();
             
            }else{

               $(".showTDRerror").toggle(!hasValue);
               $(".ibtr_submit").show();
               $('p.joberror').hide();
            }
        }else if(formID == "13"){

           let country = false;

          country = $(".tmsp_county_hidden > input").val();

          if(country == 'Japan'){
            $(".showTDRerror").hide();
          }else{
            $(".showTDRerror").toggle(!hasValue);
          }
        }
      }else{
        $(".showTDRerror").toggle(!hasValue);
      }

      
  }

  checkEDRFields();



  updateText();

  $(".showUpgradeRequest").hide();
  $(".showUpgradeRequest2").hide();

  /*
   *Populate International Roaming Plans and Long Distance Foridable Form Datas
   */

  function getFirstNonEmptyValue(dataString) {
    return (
      dataString
        .split(",")
        .map((item) => item.trim()) // Remove spaces
        .find((item) => item.length > 0) || null
    ); // Return first valid value or null
  }

  // Reusable function to filter JSON by allowed keys
  function filterJSON(data, allowedKeys) {
    let filteredData = {};
    $.each(data, function (key, value) {
      if (allowedKeys.includes(key)) {
        filteredData[key] = value;
      }
    });
    return filteredData;
  }

  $(".employee-details").on("click", function (e) {
    e.preventDefault();
    // Collect data
    const email = $("#uemail").val();
    const emp_nonce_field = $("#emp_nonce_field").val();
    const proSku = $("#proSku").val();

    $.ajax({
      url: ajaxurl,
      type: "POST",

      dataType: "json",
      data: {
        action: "get_emp_details",
        email: email,
        emp_nonce_field: emp_nonce_field,
        proSku: proSku,
      },
      success: function (response) {
        console.log(response.data);

        if (response.success) {
          var data = response.data;

          // Check if data is empty or all values are blank
          if (
            $.isEmptyObject(data) ||
            Object.values(data).every((value) => value === "")
          ) {
            console.log("Response data is blank.");
            $(".showUpgradeRequest").show();
          }

          $("input[name='fname']").val(data.FirstName);
          $("input[name='lname']").val(data.LastName);
          $("input[name='current_cost_centre']").val(data.CostCentre);

          $("input[name='manager_fname']").val(data.ManagerFirstName);
          $("input[name='manager_lname']").val(data.ManagerLastName);
          $("input[name='manager_email']").val(data.ManagerEmailId);

          // Ppulate carrier  with first valid value
          let carriers = getFirstNonEmptyValue(data.WirelessCarrier);
          let firstValidCarrier = carriers || "No Carrier Available";
          $("input[name='carrier_name']").val(firstValidCarrier);

          // poulate device model with first valid value
          let deviceModels = getFirstNonEmptyValue(data.DeviceModel);
          let firstValidDeviceModel =
            deviceModels || "No Device Model Available";
          $("input[name='device_model']").val(firstValidDeviceModel);

          let carrierStatus = getFirstNonEmptyValue(data.CarrierStatus);
          let firstValidCarrierStatus = carrierStatus || "No Status Available";
          $("input[name='subscription_status']").val(firstValidCarrierStatus);

          // Clear and repopulate the Wireless Mobile Number dropdown
          let subscriptionDropdown = $("select[name='mobileNo']");
          subscriptionDropdown.empty(); // Clears all existing options

          let subscriptionNumbers = data.SubscriptionNumber.split(",");

          subscriptionNumbers.forEach(function (number) {
            subscriptionDropdown.append(
              `<option value="${number.trim()}">${number.trim()}</option>`
            );
          });

          $("input[name='api_data']").val(
            JSON.stringify(
              filterJSON(data, [
                "DeviceModel",
                "CarrierStatus",
                "WirelessCarrier",
                "ContractExpirationDate",
                "LOSCostCentre",
                "SubscriptionCountry",
                "BusinessJustification",
                "SubscriptionType",
                "ServiceType",
              ])
            )
          );
        }
      },
    });
  });

  // employee role related changes, restriction in search for other users
  //international
  $("#field_9k7au").keyup(function () {
    const userEmail = $("#field_7hkuq").val().toLowerCase().trim();
    const givenEmail = $("#field_9k7au").val().toLowerCase().trim();

    $("#field_ytdur option").each(function () {
      var $option = $(this);
      var originalText = $option.text();

      if (userEmail === givenEmail) {
        var maskedText = originalText;
      } else {
        var maskedText = originalText.replace(
          /(\d{6})(\d+)/g,
          function (match, p1, p2) {
            return "xxxxxx" + p2;
          }
        );
      }

      $option.text(maskedText);
    });
  });

  $(".lookup").on("click", function (e) {
    e.preventDefault();

    // Collect data
    let searchBy = $("#searchBy").val();
    let searchItem = $("#searchItem").val();
    const $targetOption = $('#searchBy option[value="mobileNumber"]');
    const userEmail = $("#logged_useremail").val().toLowerCase().trim();
    const givenEmail = $("#searchItem").val().toLowerCase().trim();
    console.log(searchBy + "--" + searchItem);

    $.ajax({
      url: ajaxurl,
      type: "POST",
      dataType: "json",
      data: {
        action: "form_get_lookup_new_data",
        searchBy: searchBy,
        searchItem: searchItem,
      },
      success: function (response) {
        if (response.success) {
          var data = response.data;
          // Fill form fields
          //mask subscription number

          //console.log("lookup data", data);
          
          if(searchBy == 'mobileNumber')
          {
            if (data.EmailAddress) 
            {
              jQuery("#logged_useremail").val(data.EmailAddress);
              jQuery('#show_email_address').css('display', 'block');
            }
            
            
          }
          const lookuprole = $("#logged_user_role").val();
          const lookupuserEmail = $("#logged_useremail")
            .val()
            .toLowerCase()
            .trim();
          const lookupgivenEmail = $("#searchItem").val().toLowerCase().trim();
          console.log(
            lookupuserEmail + " " + lookupgivenEmail + " " + lookuprole
          );

          var index = 0;

          var WirelessCarrier1 = data.WirelessCarrier.split(",");
          var SubscriptionCountry1 = data.Country.split(",");
          var BusinessJustification1 = data.BusinessJustification.split(",");
          var SubscriptionType1 = data.SubscriptionType.split(",");
          var ServiceType1 = data.ServiceType.split(",");

          $("input[name='fname']").val(data.FirstName);
          $("input[name='lname']").val(data.LastName);

          $("input[name='upgradeStat']").val("No");

          var ContractExpirationDate = data.ContractExpirationDate;
          ContractExpirationDate = getFirstNonEmptyValue(
            ContractExpirationDate
          );

          // Populate current cost center with first valid value
          let losCostCentres = getFirstNonEmptyValue(data.LOSCostCentre);
          let firstValidLosCostCentre =
            losCostCentres || "No Cost Centre Available";
          $("input[name='current_cost_centre']").val(firstValidLosCostCentre);

          // Ppulate carrier  with first valid value
          let carriers = getFirstNonEmptyValue(data.WirelessCarrier);
          let firstValidCarrier = carriers || "No Carrier Available";
          $("input[name='carrier_name']").val(firstValidCarrier);

          // poulate device model with first valid value
          let deviceModels = getFirstNonEmptyValue(data.DeviceModel);
          let firstValidDeviceModel =
            deviceModels || "No Device Model Available";
          $("input[name='device_model']").val(firstValidDeviceModel);

          let carrierStatus = getFirstNonEmptyValue(data.CarrierStatus);
          let firstValidCarrierStatus = carrierStatus || "No Status Available";
          $("input[name='carrier_status']").val(firstValidCarrierStatus);

          //business justification
          let BusinessJustification = getFirstNonEmptyValue(
            data.BusinessJustification
          );
          let firstBusinessJustification =
            BusinessJustification || "No Business Justification Available";
          $("input[name='businessJustification']").val(
            firstBusinessJustification
          );

          //country
          let SubscriptionCountry = getFirstNonEmptyValue(
            data.Country
          );
          let firstSubscriptionCountry =
            SubscriptionCountry || "No Subscription Country Available";
          $("input[name='country']").val(firstSubscriptionCountry);

          //service type
          let ServiceType = getFirstNonEmptyValue(data.ServiceType);
          let firstServiceType = ServiceType || "No Service Type Available";
          $("input[name='serviceType']").val(firstServiceType);

          //index change and respective value Changes
          // now update relative fields
          $("input[name='carrier_name']").val(WirelessCarrier1[index]);
          $("input[name='country']").val(SubscriptionCountry1[index]);
          $("input[name='serviceType']").val(ServiceType1[index]);
          $("input[name='subscription_type']").val(SubscriptionType1[index]);
          $("input[name='businessJustification']").val(
            BusinessJustification1[index]
          );

          if (ContractExpirationDate != " " && ContractExpirationDate != null) {
            var date = new Date(ContractExpirationDate);

            // Format the date
            var day = date.getDate();
            var month = date.toLocaleString("default", { month: "long" });
            var year = date.getFullYear();

            var formattedDate = day + " " + month + ", " + year;

            console.log(month);
            if (month != "Invalid Date") {
            } else {
            }

            checkEligibility(ContractExpirationDate);
          } else {
            $("input[name='endDate']").val("");
            $("input[name='upgradeStat']").val("Yes");
          }
          //test for help desk role
          if (lookuprole === "help_desk" || lookuprole === "client_admin") {
            // Populate the Wireless Mobile Number dropdown
            console.log("test helpdesk");
            let subscriptionDropdown = $("select[name='mopbileNo']");
            subscriptionDropdown.empty(); // Clear existing options

            let subscriptionNumbers = data.SubscriptionNumber.split(",");

            // Create a Set from the array to automatically remove duplicates
            const uniqueSubscriptions = [...new Set(subscriptionNumbers)];

            uniqueSubscriptions.forEach(function (number) {
              subscriptionDropdown.append(
                `<option value="${number.trim()}">${number.trim()}</option>`
              );
            });
          }

          if (userEmail != givenEmail) {
            // Populate the Wireless Mobile Number dropdown
            console.log("test helpdesk");
            let subscriptionDropdown = $("select[name='mopbileNo']");
            subscriptionDropdown.empty(); // Clear existing options

            let subscriptionNumbers = data.SubscriptionNumber.split(",");

            // Create a Set from the array to automatically remove duplicates
            const uniqueSubscriptions = [...new Set(subscriptionNumbers)];

            uniqueSubscriptions.forEach(function (number) {
              subscriptionDropdown.append(
                `<option value="${number.trim()}">${number.trim()}</option>`
              );
            });
            $("#lookupSubscriptionNumber option").each(function () {
              var $lookupoption = $(this);
              var lookuporiginalText = $lookupoption.text();
              console.log("-----");
              console.log(lookuprole);
              console.log(lookuporiginalText + "lookuporiginalText");
              if (lookuprole === "manager" || lookuprole === "employee") {
                //$targetOption.prop("disabled", true);
                $targetOption.hide();
                console.log("change");
                var lookupmaskedText = lookuporiginalText.replace(
                  /(\d{6})(\d+)/g,
                  function (match, p1, p2) {
                    return "xxxxxx" + p2;
                  }
                );
              }
              console.log(lookupmaskedText);
              $lookupoption.text(lookupmaskedText);
            });
          } else {
            console.log("test234");
            // Populate the Wireless Mobile Number dropdown
            let subscriptionDropdown = $("select[name='mopbileNo']");
            subscriptionDropdown.empty(); // Clear existing options

            let subscriptionNumbers = data.SubscriptionNumber.split(",");

            // Create a Set from the array to automatically remove duplicates
            const uniqueSubscriptions = [...new Set(subscriptionNumbers)];

            uniqueSubscriptions.forEach(function (number) {
              subscriptionDropdown.append(
                `<option value="${number.trim()}">${number.trim()}</option>`
              );
            });
          }

          // Populate Subscription status with first valid value
          let subscriptionStatus = getFirstNonEmptyValue(data.CarrierStatus);
          let firstValidSubscriptionStatus = subscriptionStatus || "";
          $(".subscription_status input").val(firstValidSubscriptionStatus);

          $("input[name='api_data']").val(
            JSON.stringify(
              filterJSON(data, [
                "DeviceModel",
                "CarrierStatus",
                "WirelessCarrier",
                "ContractExpirationDate",
                "LOSCostCentre",
                "SubscriptionCountry",
                "Country",
                "BusinessJustification",
                "SubscriptionType",
                "ServiceType",
              ])
            )
          );
        }
      },
    });
  });

  //international form
  $(document).on("change", "#field_ytdur", function () {
    var subscriptionNumber = $(this).val();
    var email = $("#field_9k7au").val();
    var index = $(this).find("option:selected").index();
    $.ajax({
      url: ajaxurl,
      type: "POST",
      data: {
        action: "form_get_data",
        email,
      },
      success: function (response) {
        console.log(response.data, "International travel request");

        if (response.success) {
          var data = response.data;
          console.log("international", data);

          var WirelessCarrier = data.WirelessCarrier.split(",");
          var ServiceType = data.ServiceType.split(",");
          var SubscriptionCountry = data.SubscriptionCountry.split(",");
          var BusinessJustification = data.BusinessJustification.split(",");
          var SubscriptionType = data.SubscriptionType.split(",");

          // now update relative fields
          $("#field_5udpz").val(WirelessCarrier[index]);
          $("#field_b1i41").val(SubscriptionCountry[index]);
          // );
        }
      },
    });
  });
  //cancel form
  $(document).on("change", "#field_42mez", function () {
    var subscriptionNumber = $(this).val();
    var email = $("#field_tqbxh45").val();
    var index = $(this).find("option:selected").index();
    //console.log(index);
    $.ajax({
      url: ajaxurl,
      type: "POST",
      data: {
        action: "form_get_new_data",
        email,
      },
      success: function (response) {
        console.log(response.data, "cancel");

        if (response.success) {
          var data = response.data;
          console.log("cancel", data);

          var WirelessCarrier = data.WirelessCarrier.split(",");
          var ServiceType = data.ServiceType.split(",");
          var SubscriptionCountry = data.Country.split(",");
          var BusinessJustification = data.BusinessJustification.split(",");
          var SubscriptionType = data.SubscriptionType.split(",");
          // now update relative fields
          $("#field_wiuew35").val(WirelessCarrier[index]);
          $("#field_p1fx0").val(SubscriptionCountry[index]);
          $("#field_dyamk").val(ServiceType[index]);
          // );
        }
      },
    });
  });
  //transfer to personal
  $(document).on("change", "#field_a0all", function () {
    var subscriptionNumber = $(this).val();
    var email = $("#field_tqbxh4433").val();
    var loggedinemail = $("#field_u6w7j").val();
    var index = $(this).find("option:selected").index();
    var userRole = $("#field_bs0p5").val();
    var index1 = index;
    $.ajax({
      url: ajaxurl,
      type: "POST",
      data: {
        action: "form_get_new_data",
        email,
      },
      success: function (response) {
        console.log(response.data, "transfer to personal");

        if (response.success) {
          var data = response.data;
          console.log("transfer to personal", data);
          console.log(index1);

          if (email === loggedinemail) {
            index1 = index - 1;
          }

          var WirelessCarrier = data.WirelessCarrier.split(",");
          var ServiceType = data.ServiceType.split(",");
          var SubscriptionCountry = data.Country.split(",");
          var BusinessJustification = data.BusinessJustification.split(",");
          var SubscriptionType = data.SubscriptionType.split(",");
          console.log(WirelessCarrier[index1]);
          console.log(SubscriptionCountry[index1]);
          // now update relative fields
          $("#field_limtw").val(WirelessCarrier[index1]);
          $("#field_wiuew3433").val(SubscriptionCountry[index1]);
           $(".tmsp_county_hidden > input").val(SubscriptionCountry[index1]).trigger("input").trigger("change");
          // );
        }
      },
    });
  });
  //replace existing sim
  $(document).on("change", "#field_x8zri", function () {
    var subscriptionNumber = $(this).val();
    var email = $("#field_tqbxh3").val();
    var index = $(this).find("option:selected").index();
    $.ajax({
      url: ajaxurl,
      type: "POST",
      data: {
        action: "form_get_data",
        email,
      },
      success: function (response) {
        console.log(response.data, "cancel");

        if (response.success) {
          var data = response.data;
          console.log("cancel", data);

          var WirelessCarrier = data.WirelessCarrier.split(",");
          var ServiceType = data.ServiceType.split(",");
          var SubscriptionCountry = data.SubscriptionCountry.split(",");
          var BusinessJustification = data.BusinessJustification.split(",");
          var SubscriptionType = data.SubscriptionType.split(",");
          console.log(ServiceType[index]);

          // now update relative fields
          $("#field_8kvef").val(WirelessCarrier[index]);
          $("#field_jq1th").val(ServiceType[index]);
          $("#field_a1ehs").val(SubscriptionCountry[index]);
          if (ServiceType[index] === "Smartphone Voice+Data" || ServiceType[index] === "Mobile voice/data") {
           $("#frm_field_845_container").show();
           $("#frm_field_848_container").show();
          } else {
           $("#frm_field_845_container").hide();
           $("#frm_field_848_container").hide();
          }

          if (ServiceType[index] === "Data Only") {
            $("#frm_field_1047_container").show();
          } else {
           $("#frm_field_1047_container").hide();
          }

         

          // );
        }
      },
    });
  });
  //change mobile subscription
  $(document).on("change", "#field_1xhho", function () {
    var subscriptionNumber = $(this).val();
    var email = $("#field_tqbxh4432").val();
    var index = $(this).find("option:selected").index();
    $.ajax({
      url: ajaxurl,
      type: "POST",
      data: {
        action: "form_get_new_data",
        email,
      },
      success: function (response) {
        console.log(response.data, "cancel");

        if (response.success) {
          var data = response.data;
          console.log("cancel", data);

          var WirelessCarrier = data.WirelessCarrier.split(",");
          var ServiceType = data.ServiceType.split(",");
          var SubscriptionCountry = data.Country.split(",");
          var BusinessJustification = data.BusinessJustification.split(",");
          var SubscriptionType = data.SubscriptionType.split(",");

          // now update relative fields
          $("#field_qnbln").val(WirelessCarrier[index]);
          $("#field_wiuew3432").val(SubscriptionCountry[index]);
          // );
        }
      },
    });
  });

  //Existing mobile subscription not working request
  $(document).on("change", "#field_3f62a", function () {
    var subscriptionNumber = $(this).val();
    var email = $("#field_tqbxh44").val();
    var index = $(this).find("option:selected").index();
    $.ajax({
      url: ajaxurl,
      type: "POST",
      data: {
        action: "form_get_data",
        email,
      },
      success: function (response) {
        console.log(response.data, "cancel");

        if (response.success) {
          var data = response.data;
          console.log("cancel", data);

          var WirelessCarrier = data.WirelessCarrier.split(",");
          var ServiceType = data.ServiceType.split(",");
          var SubscriptionCountry = data.SubscriptionCountry.split(",");
          var BusinessJustification = data.BusinessJustification.split(",");
          var SubscriptionType = data.SubscriptionType.split(",");

          // now update relative fields
          $("#field_o8n3k").val(WirelessCarrier[index]);
          $("#field_48kdk").val(SubscriptionCountry[index]);
          // );
        }
      },
    });
  });

  $(document).on("change", 'select[name="mopbileNo"]', function () {
    var index = $(this).find("option:selected").index();
    var otherData = $("input[name='api_data']").val();
    console.log(otherData);
    var parseOtherData = JSON.parse(otherData);
    var CarrierStatus = parseOtherData.CarrierStatus.split(",");
    var WirelessCarrier = parseOtherData.WirelessCarrier.split(",");
    var DeviceModel = parseOtherData.DeviceModel.split(",");
    var losCostCentre = parseOtherData.LOSCostCentre.split(",");
    var ServiceType = parseOtherData.ServiceType.split(",");
    var SubscriptionCountry = parseOtherData.Country.split(",");
    var BusinessJustification = parseOtherData.BusinessJustification.split(",");
    var ContractExpirationDate =
      parseOtherData.ContractExpirationDate.split(",");
    var SubscriptionType = parseOtherData.SubscriptionType.split(",");
    console.log(SubscriptionType[index]);
    console.log(ServiceType[index]);
    console.log(WirelessCarrier[index]);
    console.log(BusinessJustification[index]);
    console.log(index);

    // now update relative fields
    $("input[name='carrier_name']").val(WirelessCarrier[index]);
    $("input[name='country']").val(SubscriptionCountry[index]);
    $("input[name='serviceType']").val(ServiceType[index]);
    $("input[name='subscription_type']").val(SubscriptionType[index]);
    $("input[name='businessJustification']").val(BusinessJustification[index]);

    if (ContractExpirationDate[index] != " ") {
      var date = new Date(ContractExpirationDate[index]);

      // Format the date
      var day = date.getDate();
      var month = date.toLocaleString("default", { month: "long" });
      var year = date.getFullYear();

      var formattedDate = day + " " + month + ", " + year;

      console.log(month);
      if (month != "Invalid Date") {
        $("input[name='endDate']").val(formattedDate);
      } else {
        $("input[name='endDate']").val("");
      }

      checkEligibility(ContractExpirationDate[index]);
    } else {
      $("input[name='endDate']").val("");
      $("input[name='upgradeStat']").val("Yes");
    }
  });

  // Function to add suffixes (st, nd, rd, th)
  function getOrdinalSuffix(day) {
    if (day > 3 && day < 21) return day + "th"; // Special case for 11th to 13th
    switch (day % 10) {
      case 1:
        return day + "st";
      case 2:
        return day + "nd";
      case 3:
        return day + "rd";
      default:
        return day + "th";
    }
  }

  function convertToDateOnlyOriginalFormat(dateString) {
    dateString = dateString.replace(/\s/g, ",");
    dateString = dateString.replace(/,,/g, ",");
    dateString = dateString.replace(/,/g, " ");

    const date = new Date(dateString);

    const parts = dateString.split(" ");
    if (parts.length >= 3) {
      return `${parts[0]} ${parts[1]} ${parts[2]}`;
    } else {
      return "Invalid Date";
    }
  }

  function checkEligibility(ContractExpirationDate) {
    var contractExpirationDate = new Date(ContractExpirationDate);
    var currentDate = new Date();

    if (currentDate <= contractExpirationDate) {
      $("input[name='upgradeStat']").val("No");
    } else {
      $("input[name='upgradeStat']").val("Yes");
    }
  }

  $(".new-device").on("click", function (e) {
    e.preventDefault();

    const categoryId = $(this).attr("data-term");

    $(".new-device-popup").show().addClass("modal-open");
    $(".pop-up-content-wrap").html('<div class="loading">Loading...</div>');

    $.ajax({
      url: ajaxurl,
      type: "POST",
      data: {
        action: "get_category_logo",
        categoryId: categoryId,
      },
      success: function (response) {
        if (response) {
          $(".pop-up-content-wrap").html(response);
        } else {
          alert("No content found for this category.");
        }
      },
      error: function (xhr, status, error) {
        console.error("AJAX error:", status, error);
        alert("There was an error loading the content.");
      },
    });
  });

  //toggle the component with class accordion_body
  $(".accordion_head").click(function () {
    if ($(".accordion_body").is(":visible")) {
      $(".accordion_body").slideUp(300);
      $(".plusminus").text("+");
    }
    if ($(this).next(".accordion_body").is(":visible")) {
      $(this).next(".accordion_body").slideUp(300);
      $(this).parent().removeClass("acc_loaded");
      $(this).children(".plusminus").text("+");
    } else {
      //$(this).parent().find('.fluid-loader-container').show();
      $(this).next(".accordion_body").slideDown(300);
      $(this).children(".plusminus").text("-");
    }
  });

  /*
   *
   */
  setTimeout(() => {
    updateEligible();
  }, 100);
  function updateEligible() {
    var eligibleToUpgrade = $("#eligibleToUpgrade").val();
    eligibleToUpgrade = $.trim(eligibleToUpgrade);

    if (eligibleToUpgrade != null && eligibleToUpgrade != "") {
      $(".elegible_to_upgrade_lost_device select")
        .val(eligibleToUpgrade)[0]
        .dispatchEvent(new Event("change", { bubbles: true }));
    }
  }
  /*
   *Added to cart Message
   */
  $(document.body).on("added_to_cart", function () {
    window.location.href = "/cart";
    toastr.success("Product has been added to cart");
  });

  // Toastr options (optional, customize as needed)
  toastr.options = {
    closeButton: true,
    debug: false,
    newestOnTop: true,
    progressBar: true,
    positionClass: "toast-bottom-right",
    preventDuplicates: false,
    onclick: null,
    showDuration: "300",
    hideDuration: "1000",
    timeOut: "5000",
    extendedTimeOut: "1000",
    showEasing: "swing",
    hideEasing: "linear",
    showMethod: "fadeIn",
    hideMethod: "fadeOut",
  };
  /*
   *Added to cart Message End
   */
  setTimeout(() => {
    if ($(".wc-block-checkout__no-payment-methods-notice").length > 0) {
      $(".wc-block-checkout__no-payment-methods-notice")
        .closest("fieldset")
        .hide();
    }
  }, 1000);

  $(".new-device-popup").hide();
  $(".upgrade-device-popup").hide();

  $(".new-device").click(function () {
    $(".new-device-popup").show();
    $(".new-device-popup").addClass("modal-open");
  });

  $(".upgrade-device").click(function () {
    $(".upgrade-device-popup").show();
    $(".upgrade-device-popup").addClass("modal-open");
  });
  $(".close-btn, .bg-overlay").click(function () {
    $(".new-device-popup").hide();
    $(".new-device-popup").removeClass("modal-open");

    $(".upgrade-device-popup").hide();
    $(".upgrade-device-popup").removeClass("modal-open");
  });

  var loader = jQuery(".edgtf-smooth-transition-loader");
  jQuery("div.reporting  a").attr("href", "javascript:void(0)");
  jQuery("div.reporting  a").attr("target", "");

  jQuery("div.reporting a").click(function () {
    //loader.show();
    jQuery.ajax({
      type: "post",
      url: ajaxurl,
      data: {
        action: "create_secure_channel",
      },
      success: function (response) {
        var result = jQuery.parseJSON(response);
        if (
          result.BackendApiKey.length > 0 &&
          result.FrontendApiKey.length > 0
        ) {
          var ezwimWindow = window.open("", "_blank");
          jQuery.ajax({
            type: "post",
            url: ajaxurl,
            data: {
              action: "get_reporting_pass_through_url",
            },

            success: function (response) {
              var result = jQuery.parseJSON(response);
              console.log(result);
              if (result[0] && result[0] != "") {
                ezwimWindow.location.href = result[0];
              }
              loader.hide();
            },
            error: function (err) {
              console.log(err);
              loader.hide();
            },
          });
        }
      },
      error: function (err) {
        console.log(err);
        loader.hide();
      },
    });
  });

  $(".employee-details-form").click(function (e) {
    e.preventDefault();
    // Collect data
    const email = $("#field_p0ub8").val();

    $.ajax({
      url: ajaxurl,
      type: "POST",
      data: {
        action: "form_get_data",
        email,
      },
      success: function (response) {
        if (response.success) {
          var data = response.data;

          if (
            $.isEmptyObject(data) ||
            Object.values(data).every((value) => value === "")
          ) {
            console.log("Response data is blank.");
            $(".showUpgradeRequest").show();
          } else {
            $(".showUpgradeRequest").hide();
          }
          // Fill form fields
          $("#field_qh4icy24112").val(data.FirstName);
          $("#field_ocfup1122").val(data.LastName);

          $("#field_nw3ks").val(data.ManagerFirstName);
          $("#field_kb9fq").val(data.ManagerLastName);
          $("#field_21zih").val(data.ManagerEmailId);

          // Populate cost center dropdown
          let costCentreDropdown = $("#field_nctb1");
          costCentreDropdown.empty(); // Clear existing options

          // Populate the Wireless Mobile Number dropdown
          let subscriptionDropdown = $("#field_uqo6m");
          subscriptionDropdown.empty(); // Clear existing options

          let subscriptionNumbers = data.SubscriptionNumber.split(",");
          //subscriptionDropdown.append(`<option value="">Select a Subscription</option>`); // Default option

          subscriptionNumbers.forEach(function (number) {
            subscriptionDropdown.append(
              `<option value="${number.trim()}">${number.trim()}</option>`
            );
          });

          // Ppulate carrier  with first valid value
          let carriers = getFirstNonEmptyValue(data.WirelessCarrier);
          let firstValidCarrier = carriers || "No Carrier Available";
          $("#field_wiuew").val(firstValidCarrier);

          // poulate device model with first valid value
          let deviceModels = getFirstNonEmptyValue(data.DeviceModel);
          let firstValidDeviceModel =
            deviceModels || "No Device Model Available";
          $("#field_q4gxy").val(firstValidDeviceModel);

          // Populate Subscription status with first valid value
          let subscriptionStatus = getFirstNonEmptyValue(data.CarrierStatus);
          let firstValidSubscriptionStatus = subscriptionStatus || "";
          $("#field_stj24").val(firstValidSubscriptionStatus);

          // Populate the hidden field that help to populate other fields in change event (Wireless Mobile Number)
          $("#field_42x5p").val(
            JSON.stringify(
              filterJSON(data, [
                "WirelessCarrier",
                "DeviceModel",
                "CarrierStatus",
                "LOSCostCentre",
              ])
            )
          );
        }
      },
      error: function (err) {
        console.log(err);
      },
    });
  });

  $(document).on("change", "#field_uqo6m", function () {
    var subscriptionNumber = $(this).val();
    var index = $(this).find("option:selected").index();
    var otherData = $("#field_42x5p").val();
    var parseOtherData = JSON.parse(otherData);
    var CarrierStatus = parseOtherData.CarrierStatus.split(",");
    var WirelessCarrier = parseOtherData.WirelessCarrier.split(",");
    var DeviceModel = parseOtherData.DeviceModel.split(",");
    var losCostCentre = parseOtherData.LOSCostCentre.split(",");
    console.log(DeviceModel);

    // now update relative fields
    $("#field_wiuew").val(WirelessCarrier[index]);
    $("#field_q4gxy").val(DeviceModel[index]);
    $("#field_stj24").val(CarrierStatus[index]);
  });

  $(".enroll-personal-form").click(function (e) {
    e.preventDefault();
    // Collect data
    const email = $("#field_tqbxh443").val();

    $.ajax({
      url: ajaxurl,
      type: "POST",
      data: {
        action: "form_get_data",
        email,
      },
      success: function (response) {
        //console.log(response.data);

        if (response.success) {
          var data = response.data;

          if (
            $.isEmptyObject(data) ||
            Object.values(data).every((value) => value === "")
          ) {
            console.log("Response data is blank.");
            $(".showUpgradeRequest").show();
          } else {
            $(".showUpgradeRequest").hide();
          }
          // Fill form fields
          $("#field_qh4icy2411543").val(data.FirstName);
          $("#field_ocfup11443").val(data.LastName);

          // Populate cost center dropdown
          let costCentreDropdown = $("#field_nctb1443");
          costCentreDropdown.empty(); // Clear existing options
        }
      },
      error: function (err) {
        console.log(err);
      },
    });
  });

  $(".change-cost-centre-form").click(function (e) {
    e.preventDefault();
    // Collect data
    const email = $("#field_tqbxh442").val();

    //console.log(email);

    $.ajax({
      url: ajaxurl,
      type: "POST",
      data: {
        action: "form_get_data",
        email,
      },
      success: function (response) {
        //console.log(response.data);

        if (response.success) {
          var data = response.data;
          // Fill form fields

          if (
            $.isEmptyObject(data) ||
            Object.values(data).every((value) => value === "")
          ) {
            console.log("Response data is blank.");
            $(".showUpgradeRequest").show();
          } else {
            $(".showUpgradeRequest").hide();
          }
          $("#field_qh4icy2411542").val(data.FirstName);
          $("#field_ocfup11442").val(data.LastName);

          //$("#field_823e8a").val(data.CostCentre);

          // Populate cost center dropdown
          let costCentreDropdown = $("#field_2jorm");
          costCentreDropdown.empty(); // Clear existing options

          // Populate the Wireless Mobile Number dropdown
          let subscriptionDropdown = $("#field_uqo6m342");
          subscriptionDropdown.empty(); // Clear existing options

          let subscriptionNumbers = data.SubscriptionNumber.split(",");
          //subscriptionDropdown.append(`<option value="">Select a Subscription</option>`); // Default option

          subscriptionNumbers.forEach(function (number) {
            subscriptionDropdown.append(
              `<option value="${number.trim()}">${number.trim()}</option>`
            );
          });

          // Ppulate carrier  with first valid value
          let carriers = getFirstNonEmptyValue(data.WirelessCarrier);
          let firstValidCarrier = carriers || "No Carrier Available";
          $("#field_wiuew342").val(firstValidCarrier);

          // poulate device model with first valid value
          let deviceModels = getFirstNonEmptyValue(data.DeviceModel);
          let firstValidDeviceModel =
            deviceModels || "No Device Model Available";
          $("#field_xr2fm").val(firstValidDeviceModel);

          let losCostCentres = getFirstNonEmptyValue(data.LOSCostCentre);
          let firstValidLosCostCentre =
            losCostCentres || "No Cost Centre Available";
          $("#field_823e8a").val(firstValidLosCostCentre);

          // Populate Subscription status with first valid value
          let subscriptionStatus = getFirstNonEmptyValue(data.CarrierStatus);
          let firstValidSubscriptionStatus = subscriptionStatus || "";
          $("#field_schhk").val(firstValidSubscriptionStatus);

          // Populate the hidden field that help to populate other fields in change event (Wireless Mobile Number)
          $("#field_hysmw").val(
            JSON.stringify(
              filterJSON(data, [
                "WirelessCarrier",
                "DeviceModel",
                "CarrierStatus",
                "LOSCostCentre",
              ])
            )
          );
        }
      },
      error: function (err) {
        console.log(err);
      },
    });
  });

  $(document).on("change", "#field_uqo6m342", function () {
    var subscriptionNumber = $(this).val();
    var index = $(this).find("option:selected").index();
    var otherData = $("#field_hysmw").val();
    var parseOtherData = JSON.parse(otherData);
    var CarrierStatus = parseOtherData.CarrierStatus.split(",");
    var WirelessCarrier = parseOtherData.WirelessCarrier.split(",");
    var DeviceModel = parseOtherData.DeviceModel.split(",");
    var losCostCentre = parseOtherData.LOSCostCentre.split(",");

    console.log(DeviceModel);
    //console.log(index);

    // now update relative fields
    $("#field_wiuew342").val(WirelessCarrier[index]);
    $("#field_xr2fm").val(DeviceModel[index]);
    $("#field_schhk").val(CarrierStatus[index]);
    $("#field_823e8a").val(losCostCentre[index]);
  });

  $(document).on("keyup", "#field_ygbd7", function () {
    let email = $(this).val();
    console.log(email);

    $.ajax({
      url: ajaxurl,
      type: "POST",

      dataType: "json",
      data: {
        action: "form_get_data",
        email: email,
      },
      success: function (response) {
        var data = response.data;

        if (
          $.isEmptyObject(data) ||
          Object.values(data).every((value) => value === "")
        ) {
          console.log("Response data is blank.");
          $(".showUpgradeRequest2").show();
        } else {
          $(".showUpgradeRequest2").hide();
        }
      },
      error: function () {
        console.error("Error fetching data");
      },
    });
  });
  //Cancel a mobile subscription request
  $(".cancel-wireless-contract-form").click(function (e) {
    e.preventDefault();
    // Collect data
    //const mobile = $('#field_uqo6m35').val();
    const email = $("#field_tqbxh45").val();
    //console.log(email);

    $.ajax({
      url: ajaxurl,
      type: "POST",
      data: {
        action: "form_get_new_data",
        email,
      },
      success: function (response) {
        console.log("cancel contract");
        console.log(response.data);

        if (response.success) {
          var data = response.data;

          if (
            $.isEmptyObject(data) ||
            Object.values(data).every((value) => value === "")
          ) {
            console.log("Response data is blank.");
            $(".showTDRerror ").show();
          } else {
            $(".showTDRerror ").hide();
          }

          // Fill form fields
          //core id
          $("#field_btva").val(data.EmployeeId);
          //job level
          $("#field_9infn").val(data.EmployeeSubType);
          //service Type
          //field_dyamk
          let serviceType = getFirstNonEmptyValue(data.ServiceType);
          let firstValidServiceType = serviceType || "No Carrier Available";
          $("#field_dyamk").val(firstValidServiceType);

          //EE company
          // let eecompany = getFirstNonEmptyValue(data.EECompany);
          // let firstValidEECompany = eecompany || "No EE company Available";
          // $("#field_je8lj").val(firstValidEECompany);

          //manager information

          $("#field_fyliw").val(
            data.ManagerFirstName + " " + data.ManagerLastName
          );
          $("#field_sc53e").val(data.ManagerEmailId);
          $("#field_qajz4").val(data.ManagerJobLevel);

          $(".first_name input").val(data.FirstName);
          $(".last_name input").val(data.LastName);
          //$("#field_tttmn").val(data.FirstName + " " + data.LastName);
          //$("#field_zvulw").val(data.EmailAddress);
          //$(".los_cost_centre input").val(data.CostCentre);

          // Ppulate carrier  with first valid value
          let carriers = getFirstNonEmptyValue(data.WirelessCarrier);
          let firstValidCarrier = carriers || "No Carrier Available";
          $("#field_wiuew35").val(firstValidCarrier);

          // //populate first plan country
          let plancountrycode = getFirstNonEmptyValue(data.Country);
          // console.log(plancountrycode);
          let firstSubscriptionCountry =
            plancountrycode || "No Country Available";
          console.log(firstSubscriptionCountry, "firstSubscriptionCountry");
          $("#field_p1fx0").val(firstSubscriptionCountry);

          // poulate device model with first valid value
          let deviceModels = getFirstNonEmptyValue(data.DeviceModel);
          let firstValidDeviceModel =
            deviceModels || "No Device Model Available";
          $(".device_model input").val(firstValidDeviceModel);

          let losCostCentres = getFirstNonEmptyValue(data.LOSCostCentre);
          let firstValidLosCostCentre =
            losCostCentres || "No Cost Centre Available";
          $(".los_cost_centre input").val(firstValidLosCostCentre);

          let contractExpirationDates = getFirstNonEmptyValue(
            data.ContractExpirationDate
          );
          let firstContractExpirationDate = contractExpirationDates || "Yes";
          $(".upgrade_eligible_date input").val(firstContractExpirationDate);

          // Populate the Wireless Mobile Number dropdown
          let subscriptionDropdown = $("#field_42mez");
          subscriptionDropdown.empty(); // Clear existing options

          let subscriptionNumbers = data.SubscriptionNumber.split(",");
          //subscriptionDropdown.append(`<option value="">Select a Subscription</option>`); // Default option
          // Create a Set from the array to automatically remove duplicates
          const uniqueSubscriptions = [...new Set(subscriptionNumbers)];

          uniqueSubscriptions.forEach(function (number) {
            subscriptionDropdown.append(
              `<option value="${number.trim()}">${number.trim()}</option>`
            );
          });

          // role wise change
          var cancelFormRole = $("#field_j54pf").val();
          // var cancelformRoles = cancelFormRole.split(",");
          console.log(cancelFormRole);

          if (
            cancelFormRole == "13" ||
            cancelFormRole == "8" ||
            cancelFormRole == "8" ||
            cancelFormRole == "8" ||
            cancelFormRole == "Employees" ||
            cancelFormRole == "Employees" ||
            cancelFormRole == "Managers" ||
            cancelFormRole == "Managers"
          ) {
            const canceluserEmail = $("#field_tqbxh45")
              .val()
              .toLowerCase()
              .trim();
            const cancelgivenEmail = $("#field_s4hyc")
              .val()
              .toLowerCase()
              .trim();

            $("#field_42mez option").each(function () {
              var $canceloption = $(this);
              var canceloriginalText = $canceloption.text();

              if (canceluserEmail === cancelgivenEmail) {
                var cancelmaskedText = canceloriginalText;
              } else {
                var cancelmaskedText = canceloriginalText.replace(
                  /(\d{6})(\d+)/g,
                  function (match, p1, p2) {
                    return "xxxxxx" + p2;
                  }
                );
              }

              $canceloption.text(cancelmaskedText);
            });
          }

          // end role wise change //

          // Populate Subscription status with first valid value
          let subscriptionStatus = getFirstNonEmptyValue(data.CarrierStatus);
          let firstValidSubscriptionStatus = subscriptionStatus || "";
          $(".subscription_status input").val(firstValidSubscriptionStatus);

          // Populate cost center dropdown
          let costCentreDropdown = $("#field_mib3l");
          costCentreDropdown.empty(); // Clear existing options

          // Populate the hidden field that help to populate other fields in change event (Wireless Mobile Number)
          $("#field_5tfnt").val(
            JSON.stringify(
              filterJSON(data, [
                "WirelessCarrier",
                "DeviceModel",
                "CarrierStatus",
                "ContractExpirationDate",
                "LOSCostCentre",
              ])
            )
          );
        }
      },
      error: function (err) {
        console.log(err);
      },
    });
  });

  $(document).on("change", "#field_uqo6m35", function () {
    var subscriptionNumber = $(this).val();
    var index = $(this).find("option:selected").index();
    var otherData = $("#field_5tfnt").val();
    var parseOtherData = JSON.parse(otherData);
    var CarrierStatus = parseOtherData.CarrierStatus.split(",");
    var WirelessCarrier = parseOtherData.WirelessCarrier.split(",");
    var DeviceModel = parseOtherData.DeviceModel.split(",");
    var losCostCentre = parseOtherData.LOSCostCentre.split(",");

    var ContractExpirationDate =
      parseOtherData.ContractExpirationDate.split(",");
    console.log(DeviceModel);
    //console.log(index);

    // now update relative fields
    $(".carrier_name input").val(WirelessCarrier[index]);
    $(".device_model input").val(DeviceModel[index]);
    $(".subscription_status input").val(CarrierStatus[index]);

    $(".los_cost_centre input").val(losCostCentre[index]);

    if (ContractExpirationDate[index] != " ") {
      var contractDateWithoutTime = convertToDateOnlyOriginalFormat(
        ContractExpirationDate[index]
      );

      if (contractDateWithoutTime != "Invalid Date") {
        $(".upgrade_eligible_date input").val(contractDateWithoutTime);
      } else {
        $(".upgrade_eligible_date input").val("Yes");
      }
    } else {
      $(".upgrade_eligible_date input").val("Yes");
    }
  });

  $(document).on(
    "keyup",
    ".current_cost_center .chosen-search-input",
    function () {
      let text = $(this).val();
      console.log(text);
      let select = $(".current_cost_center select");

      //select.append('<option value="">Search Cost Centre...</option>');
      $.ajax({
        url: ajaxurl,
        type: "POST",

        dataType: "json",
        data: {
          action: "get_cost_centres",
          text: text,
        },
        success: function (response) {
          let select_html = "";
          if (response.length > 0) {
            for (let i = 0; i < response.length; i++) {
              let costcentre_ = response[i].CostCentre;
              select_html +=
                '<option value="' +
                response[i].CostCentre +
                '">' +
                response[i].CostCentre +
                "</option>";
            }
          } else {
            select_html += '<option value="">No Cost Centre Found..</option>';
          }

          select.html(select_html);
          $(".chosen-search-input").focus();
        },
        error: function () {
          console.error("Error fetching data");
        },
        complete: function () {
          let searchInputValue = $(
            ".current_cost_center .chosen-search-input"
          ).val();
          select.trigger("chosen:updated");
          $(".current_cost_center .chosen-search-input").val(searchInputValue);
        },
      });
    }
  );
  $(".current_cost_center select").chosen({
    allow_single_deselect: true,
    no_results_text: "Searching...",
    placeholder_text_single: "Select Cost Centre...",
  });

  $(document).on(
    "keyup",
    ".search_cost_center .chosen-search-input",
    function () {
      let text = $(this).val();
      console.log(text);
      let select = $(".search_cost_center select");

      //select.append('<option value="">Search Cost Centre...</option>');
      $.ajax({
        url: ajaxurl,
        type: "POST",

        dataType: "json",
        data: {
          action: "get_cost_centres",
          text: text,
        },
        success: function (response) {
          let select_html = "";
          if (response.length > 0) {
            for (let i = 0; i < response.length; i++) {
              let costcentre_ = response[i].CostCentre;
              select_html +=
                '<option value="' +
                response[i].CostCentre +
                '">' +
                response[i].CostCentre +
                "</option>";
            }
          } else {
            select_html += '<option value="">No Cost Centre Found..</option>';
          }

          select.html(select_html);
          //select.trigger("chosen:updated");
          $(".chosen-search-input").focus();
        },
        error: function () {
          console.error("Error fetching data");
        },
        complete: function () {
          // Hide the loader after the AJAX request completes
          //$('#loader').hide();
          // Preserve the current search input value
          let searchInputValue = $(
            ".search_cost_center .chosen-search-input"
          ).val();

          // Manually trigger the Chosen refresh without resetting the search input text
          select.trigger("chosen:updated");

          // Reapply the preserved search input text
          $(".search_cost_center .chosen-search-input").val(searchInputValue);
        },
      });
    }
  );
  $(".search_cost_center select").chosen({
    allow_single_deselect: true,
    no_results_text: "Searching...",
    placeholder_text_single: "Select Cost Centre...",
  });

  $(".return-device-form").click(function (e) {
    e.preventDefault();
    // Collect data
    const email = $("#field_tqbxh44333").val();

    $.ajax({
      url: ajaxurl,
      type: "POST",
      data: {
        action: "form_get_data",
        email,
      },
      success: function (response) {
        //console.log(response.data);

        if (response.success) {
          var data = response.data;
          if (
            $.isEmptyObject(data) ||
            Object.values(data).every((value) => value === "")
          ) {
            console.log("Response data is blank.");
            $(".showUpgradeRequest").show();
          } else {
            $(".showUpgradeRequest").hide();
          }
          // Fill form fields
          $("#field_qh4icy241154333").val(data.FirstName);
          $("#field_ocfup1144333").val(data.LastName);
        }
      },
      error: function (err) {
        console.log(err);
      },
    });
  });

  $(".upgrade-device-service-form").click(function (e) {
    e.preventDefault();
    // Collect data
    const email = $("#field_tqbxh443343").val();
    $.ajax({
      url: ajaxurl,
      type: "POST",
      data: {
        action: "form_get_data",
        email,
      },
      success: function (response) {
        //console.log(response.data);

        if (response.success) {
          var data = response.data;
          if (
            $.isEmptyObject(data) ||
            Object.values(data).every((value) => value === "")
          ) {
            console.log("Response data is blank.");
            $(".showUpgradeRequest").show();
          } else {
            $(".showUpgradeRequest").hide();
          }
          // Fill form fields
          $("#field_qh4icy2411543343").val(data.FirstName);
          $("#field_ocfup11443343").val(data.LastName);

          // Ppulate carrier  with first valid value
          let carriers = getFirstNonEmptyValue(data.WirelessCarrier);
          let firstValidCarrier = carriers || "No Carrier Available";
          $("#field_iq0fu").val(firstValidCarrier);

          // poulate device model with first valid value
          let deviceModels = getFirstNonEmptyValue(data.DeviceModel);
          let firstValidDeviceModel =
            deviceModels || "No Device Model Available";
          $("#field_dj3ub").val(firstValidDeviceModel);

          let losCostCentres = getFirstNonEmptyValue(data.LOSCostCentre);
          let firstValidLosCostCentre =
            losCostCentres || "No Cost Centre Available";
          $("#field_ftgib32").val(firstValidLosCostCentre);

          // Populate the Wireless Mobile Number dropdown
          let subscriptionDropdown = $("#field_epjhi");
          subscriptionDropdown.empty(); // Clear existing options

          let subscriptionNumbers = data.SubscriptionNumber.split(",");
          //subscriptionDropdown.append(`<option value="">Select a Subscription</option>`); // Default option

          // Create a Set from the array to automatically remove duplicates
          const uniqueSubscriptions = [...new Set(subscriptionNumbers)];

          uniqueSubscriptions.forEach(function (number) {
            subscriptionDropdown.append(
              `<option value="${number.trim()}">${number.trim()}</option>`
            );
          });

          var ContractExpirationDate = data.ContractExpirationDate;
          ContractExpirationDate = getFirstNonEmptyValue(
            ContractExpirationDate
          );
          console.log(ContractExpirationDate);

          if (ContractExpirationDate != " " && ContractExpirationDate != null) {
            var date = new Date(ContractExpirationDate);

            // Format the date
            var day = date.getDate();
            var month = date.toLocaleString("default", { month: "long" });
            var year = date.getFullYear();

            var formattedDate = day + " " + month + ", " + year;

            console.log(month);
            if (month != "Invalid Date") {
              $("#field_w3bxr").val(formattedDate);
            } else {
              $("#field_w3bxr").val("");
            }

            if (date <= ContractExpirationDate) {
              $("#field_rgxop").val("No");
            } else {
              $("#field_rgxop").val("Yes");
            }
          } else {
            $("#field_w3bxr").val("");
            $("#field_rgxop").val("Yes");
          }

          // Show Mobile Device as per Segmentation
          let segmentation = data.Segmentation;
          const classForHide = "hide-on-load";

          if (segmentation && segmentation.toLowerCase() === "end users") {
            if ($("#frm_field_636_container").hasClass(classForHide)) {
            } else {
              $("#frm_field_636_container").addClass(classForHide);
            }

            if ($("#frm_field_711_container").hasClass(classForHide)) {
            } else {
              $("#frm_field_711_container").addClass(classForHide);
            }

            if ($("#frm_field_712_container").hasClass(classForHide)) {
              $("#frm_field_712_container").removeClass(classForHide);
            } else {
            }
          } else if (
            segmentation &&
            segmentation.toLowerCase() === "end users - voice only"
          ) {
            if ($("#frm_field_636_container").hasClass(classForHide)) {
              // $("#frm_field_636_container").removeClass(classForHide);
            } else {
              $("#frm_field_636_container").addClass(classForHide);
            }

            if ($("#frm_field_711_container").hasClass(classForHide)) {
              $("#frm_field_711_container").removeClass(classForHide);
            } else {
            }

            if ($("#frm_field_712_container").hasClass(classForHide)) {
            } else {
              $("#frm_field_712_container").addClass(classForHide);
            }
          } else if (
            segmentation &&
            segmentation.toLowerCase() === "telecom admin"
          ) {
            if ($("#frm_field_636_container").hasClass(classForHide)) {
              $("#frm_field_636_container").removeClass(classForHide);
            } else {
            }

            if ($("#frm_field_711_container").hasClass(classForHide)) {
            } else {
              $("#frm_field_711_container").addClass(classForHide);
            }

            if ($("#frm_field_712_container").hasClass(classForHide)) {
            } else {
              $("#frm_field_712_container").addClass(classForHide);
            }
          }

          // Populate the hidden field that help to populate other fields in change event (Wireless Mobile Number)
          $("#field_i3piv32").val(
            JSON.stringify(
              filterJSON(data, [
                "WirelessCarrier",
                "DeviceModel",
                "CarrierStatus",
                "LOSCostCentre",
                "Segmentation",
              ])
            )
          );
        }
      },
      error: function (err) {
        console.log(err);
      },
    });
  });
  //International travel request
  $(".international-business-form").click(function (e) {
    //alert('rres');
    e.preventDefault();
    // Collect data
    const email = $("#field_9k7au").val();
    $.ajax({
      url: ajaxurl,
      type: "POST",
      data: {
        action: "form_get_data",
        email,
      },
      success: function (response) {
        console.log(response.data, "International travel request");

        if (response.success) {
          var data = response.data;
          if (
            $.isEmptyObject(data) ||
            Object.values(data).every((value) => value === "")
          ) {
            console.log("Response data is blank.");
            $(".showTDRerror").show();
            $(".showUpgradeRequest").show();
          } else {
            $(".showUpgradeRequest").hide();
            $(".showTDRerror").hide();
          }
          // Fill form fields
          $("#field_jc5c7_first").val(data.FirstName);
          $("#field_jc5c7_last").val(data.LastName);

          $("#field_2dvib").val(
            data.ManagerFirstName + " " + data.ManagerLastName
          );
          $("#field_sggdc").val(data.ManagerEmailId);
          $("#field_arbpx").val(data.ManagerJobLevel);
          $("#field_59p60").val(data.EmployeeId); //core id
          $("#field_kzj9g").val(data.EmployeeSubType); //job level
		  var employeeSubtype = data.EmployeeSubType;
		  // Check if the value is between 1 and 6 (inclusive)
    if (employeeSubtype >= 1 && employeeSubtype <= 6) {
        $('p.joberror').hide();
        $(".ibtr_submit").show();
    } else {
        $('p.joberror').show();
        $(".ibtr_submit").hide();
        
         // Clear fields
        $("#field_jc5c7_first").val('');
        $("#field_jc5c7_last").val('');
        $("#field_2dvib").val('');
        $("#field_sggdc").val('');
        $("#field_arbpx").val('');
        $("#field_59p60").val('');
        $("#field_kzj9g").val('');
        
        return; 
    }
          let eecompany = getFirstNonEmptyValue(data.EECompany);
          $("#field_8vcoi").val(eecompany);
          //get first service Type
          let serviceType = getFirstNonEmptyValue(data.ServiceType);
          let firstValidServiceType =
            serviceType || "No Service Type Available";
          $("#field_kxy8a").val(firstValidServiceType);

          //get subscription Type
          let SubscriptionType = getFirstNonEmptyValue(data.SubscriptionType);
          let firstValidSubscriptionType =
            SubscriptionType || "No Subscription Type available";
          $("#field_ytdur").val(firstValidSubscriptionType);

          //get Subscription country
          //SubscriptionCountry
          let SubscriptionCountry = getFirstNonEmptyValue(
            data.SubscriptionCountry
          );
          let firstValidSubscriptionCountry =
            SubscriptionCountry || "No Subscription Country available";
          $("#field_b1i41").val(firstValidSubscriptionCountry);

          // Populate the subscription type dropdown
          let subscriptionTypeDropdown = $("#field_rln0s");
          subscriptionTypeDropdown.empty(); // Clear existing options

          let subscriptionTypes = data.SubscriptionType.split(",");
          //subscriptionDropdown.append(`<option value="">Select a Subscription</option>`); // Default option

          subscriptionTypes.forEach(function (number) {
            subscriptionTypeDropdown.append(
              `<option value="${number.trim()}">${number.trim()}</option>`
            );
          });

          // Ppulate carrier  with first valid value
          let carriers = getFirstNonEmptyValue(data.WirelessCarrier);
          let firstValidCarrier = carriers || "No Carrier Available";
          $("#field_5udpz").val(firstValidCarrier);

          // poulate device model with first valid value
          let deviceModels = getFirstNonEmptyValue(data.DeviceModel);
          let firstValidDeviceModel =
            deviceModels || "No Device Model Available";
          $("#field_dj3ub").val(firstValidDeviceModel);

          let losCostCentres = getFirstNonEmptyValue(data.LOSCostCentre);
          let firstValidLosCostCentre =
            losCostCentres || "No Cost Centre Available";
          $("#field_ftgib32").val(firstValidLosCostCentre);

          let costCentre = data.CostCentre;
          $("#field_ftgib3").val(costCentre);

          // Populate the Wireless Mobile Number dropdown
          let subscriptionDropdown = $("#field_ytdur");
          subscriptionDropdown.empty(); // Clear existing options

          let subscriptionNumbers = data.SubscriptionNumber.split(",");
          //subscriptionDropdown.append(`<option value="">Select a Subscription</option>`); // Default option

          subscriptionNumbers.forEach(function (number) {
            subscriptionDropdown.append(
              `<option value="${number.trim()}">${number.trim()}</option>`
            );
          });
          // role wise change
          var intFormRole = $("#field_m1l5r").val();
          var formRoles = intFormRole.split(",");
          console.log(intFormRole + " intFormRole");
          if (
            formRoles[0] == "13" ||
            formRoles[1] == "13" ||
            formRoles[0] == "8" ||
            formRoles[1] == "8" ||
            formRoles[0] == "employee" ||
            formRoles[1] == "employee" ||
            formRoles[0] == "manager" ||
            formRoles[1] == "manager"
          ) {
            const userEmail = $("#field_7hkuq").val().toLowerCase().trim();
            const givenEmail = $("#field_9k7au").val().toLowerCase().trim();

            $("#field_ytdur option").each(function () {
              var $option = $(this);
              var originalText = $option.text();

              if (userEmail === givenEmail) {
                var maskedText = originalText;
              } else {
                var maskedText = originalText.replace(
                  /(\d{6})(\d+)/g,
                  function (match, p1, p2) {
                    return "xxxxxx" + p2;
                  }
                );
              }

              $option.text(maskedText);
            });
          }

          // end role wise change //
          var ContractExpirationDate = data.ContractExpirationDate;
          ContractExpirationDate = getFirstNonEmptyValue(
            ContractExpirationDate
          );
          console.log(ContractExpirationDate);

          if (ContractExpirationDate != " " && ContractExpirationDate != null) {
            var date = new Date(ContractExpirationDate);

            // Format the date
            var day = date.getDate();
            var month = date.toLocaleString("default", { month: "long" });
            var year = date.getFullYear();

            var formattedDate = day + " " + month + ", " + year;

            console.log(month);
            if (month != "Invalid Date") {
              $("#field_w3bxr").val(formattedDate);
            } else {
              $("#field_w3bxr").val("");
            }

            if (date <= ContractExpirationDate) {
              $("#field_rgxop").val("No");
            } else {
              $("#field_rgxop").val("Yes");
            }
          } else {
            $("#field_w3bxr").val("");
            $("#field_rgxop").val("Yes");
          }

          // Show Mobile Device as per Segmentation
          let segmentation = data.Segmentation;
          const classForHide = "hide-on-load";

          if (segmentation && segmentation.toLowerCase() === "end users") {
            if ($("#frm_field_614_container").hasClass(classForHide)) {
              // $("#frm_field_614_container").removeClass(classForHide);
            } else {
              $("#frm_field_614_container").addClass(classForHide);
            }

            if ($("#frm_field_706_container").hasClass(classForHide)) {
              $("#frm_field_706_container").removeClass(classForHide);
            } else {
            }

            if ($("#frm_field_707_container").hasClass(classForHide)) {
            } else {
              $("#frm_field_707_container").addClass(classForHide);
            }
          } else if (
            segmentation &&
            segmentation.toLowerCase() === "end users - voice only"
          ) {
            if ($("#frm_field_614_container").hasClass(classForHide)) {
            } else {
              $("#frm_field_614_container").addClass(classForHide);
            }

            if ($("#frm_field_706_container").hasClass(classForHide)) {
            } else {
              $("#frm_field_706_container").addClass(classForHide);
            }

            if ($("#frm_field_707_container").hasClass(classForHide)) {
              $("#frm_field_707_container").removeClass(classForHide);
            } else {
            }
          } else if (
            segmentation &&
            segmentation.toLowerCase() === "telecom admin"
          ) {
            if ($("#frm_field_614_container").hasClass(classForHide)) {
              $("#frm_field_614_container").removeClass(classForHide);
            } else {
            }

            if ($("#frm_field_706_container").hasClass(classForHide)) {
            } else {
              $("#frm_field_706_container").addClass(classForHide);
            }

            if ($("#frm_field_707_container").hasClass(classForHide)) {
            } else {
              $("#frm_field_707_container").addClass(classForHide);
            }
          }

          // Populate the hidden field that help to populate other fields in change event (Wireless Mobile Number)
          $("#field_i3piv3").val(
            JSON.stringify(
              filterJSON(data, [
                "WirelessCarrier",
                "DeviceModel",
                "CarrierStatus",
                "LOSCostCentre",
                "Segmentation",
              ])
            )
          );
        }
      },
      error: function (err) {
        console.log(err);
      },
    });
  });
  //new device
  $(".purchase-device-service-form").click(function (e) {
     
    $(".frm_final_submit").show();
    e.preventDefault();
    // Collect data
    const email = $("#field_tqbxh443342").val();

    $.ajax({
      url: ajaxurl,
      type: "POST",
      data: {
        action: "form_get_data",
        email,
      },
      success: function (response) {
        console.log(response.data, "New mobile subscription request");
        if (response.success) {
          var data = response.data;
          if (
            $.isEmptyObject(data) ||
            Object.values(data).every((value) => value === "")
          ) {
            console.log("Response data is blank.");
         

           // jQuery('#field_tqbxh443342_label').after('<span class="frm_required blank_api_data"> Unable to find this user, please enter a different email.</span>');
            $(".showTDRerror").show();

            $(".showUpgradeRequest").show();
          } else {
            $(".showUpgradeRequest").hide();
            $(".showTDRerror").hide();
          }

          // Fill form fields
          $("#field_qh4icy2411543342").val(data.FirstName);
          $("#field_ll94o").val(data.FirstName);
          $("#field_ocfup11443342").val(data.LastName);
          $("#field_p4qaa").val(data.LastName);
          //$("#field_mta3p").val(data.FirstName + " " + data.LastName);
          //$("#field_6a5yt").val(data.EmailAddress);
          $("#field_mi9xz").val(
            data.ManagerFirstName + " " + data.ManagerLastName
          );
          $("#field_v3umd").val(data.ManagerEmailId);
          $("#field_d3woz").val(data.ManagerJobLevel);
          $("#field_dcgcq").val(data.EmployeeId);
          $("#field_5j3bw").val(data.EmployeeSubType);
          let eecompany = getFirstNonEmptyValue(data.EECompany);
          $("#field_7n5eu").val(eecompany);
          //get first service Type
          let serviceType = getFirstNonEmptyValue(data.ServiceType);
          let firstValidServiceType =
            serviceType || "No Service Type Available";
          $("#field_kxy8a").val(firstValidServiceType);

          //get subscription Type
          let SubscriptionType = getFirstNonEmptyValue(data.SubscriptionType);
          let firstValidSubscriptionType =
            SubscriptionType || "No Subscription Type available";
          $("#field_rln0s").val(firstValidSubscriptionType);

          // Populate the subscription type dropdown
          let subscriptionTypeDropdown = $("#field_rln0s");
          subscriptionTypeDropdown.empty(); // Clear existing options

          let subscriptionTypes = data.SubscriptionType.split(",");
          //subscriptionDropdown.append(`<option value="">Select a Subscription</option>`); // Default option

          subscriptionTypes.forEach(function (number) {
            subscriptionTypeDropdown.append(
              `<option value="${number.trim()}">${number.trim()}</option>`
            );
          });

          // Ppulate carrier  with first valid value
          let carriers = getFirstNonEmptyValue(data.WirelessCarrier);
          let firstValidCarrier = carriers || "No Carrier Available";
          $("#field_iq0fu").val(firstValidCarrier);

          // poulate device model with first valid value
          let deviceModels = getFirstNonEmptyValue(data.DeviceModel);
          let firstValidDeviceModel =
            deviceModels || "No Device Model Available";
          $("#field_dj3ub").val(firstValidDeviceModel);

          let losCostCentres = getFirstNonEmptyValue(data.LOSCostCentre);
          let firstValidLosCostCentre =
            losCostCentres || "No Cost Centre Available";
          $("#field_ftgib32").val(firstValidLosCostCentre);

          let costCentre = data.CostCentre;
          $("#field_ftgib3").val(costCentre);

          // Populate the Wireless Mobile Number dropdown
          let subscriptionDropdown = $("#field_epjhi");
          subscriptionDropdown.empty(); // Clear existing options

          let subscriptionNumbers = data.SubscriptionNumber.split(",");
          //subscriptionDropdown.append(`<option value="">Select a Subscription</option>`); // Default option

          subscriptionNumbers.forEach(function (number) {
            subscriptionDropdown.append(
              `<option value="${number.trim()}">${number.trim()}</option>`
            );
          });

          var ContractExpirationDate = data.ContractExpirationDate;
          ContractExpirationDate = getFirstNonEmptyValue(
            ContractExpirationDate
          );
          console.log(ContractExpirationDate);

          if (ContractExpirationDate != " " && ContractExpirationDate != null) {
            var date = new Date(ContractExpirationDate);

            // Format the date
            var day = date.getDate();
            var month = date.toLocaleString("default", { month: "long" });
            var year = date.getFullYear();

            var formattedDate = day + " " + month + ", " + year;

            console.log(month);
            if (month != "Invalid Date") {
              $("#field_w3bxr").val(formattedDate);
            } else {
              $("#field_w3bxr").val("");
            }

            if (date <= ContractExpirationDate) {
              $("#field_rgxop").val("No");
            } else {
              $("#field_rgxop").val("Yes");
            }
          } else {
            $("#field_w3bxr").val("");
            $("#field_rgxop").val("Yes");
          }

          // Show Mobile Device as per Segmentation
          let segmentation = data.Segmentation;
          const classForHide = "hide-on-load";

          if (segmentation && segmentation.toLowerCase() === "end users") {
            if ($("#frm_field_614_container").hasClass(classForHide)) {
              // $("#frm_field_614_container").removeClass(classForHide);
            } else {
              $("#frm_field_614_container").addClass(classForHide);
            }

            if ($("#frm_field_706_container").hasClass(classForHide)) {
              $("#frm_field_706_container").removeClass(classForHide);
            } else {
            }

            if ($("#frm_field_707_container").hasClass(classForHide)) {
            } else {
              $("#frm_field_707_container").addClass(classForHide);
            }
          } else if (
            segmentation &&
            segmentation.toLowerCase() === "end users - voice only"
          ) {
            if ($("#frm_field_614_container").hasClass(classForHide)) {
            } else {
              $("#frm_field_614_container").addClass(classForHide);
            }

            if ($("#frm_field_706_container").hasClass(classForHide)) {
            } else {
              $("#frm_field_706_container").addClass(classForHide);
            }

            if ($("#frm_field_707_container").hasClass(classForHide)) {
              $("#frm_field_707_container").removeClass(classForHide);
            } else {
            }
          } else if (
            segmentation &&
            segmentation.toLowerCase() === "telecom admin"
          ) {
            if ($("#frm_field_614_container").hasClass(classForHide)) {
              $("#frm_field_614_container").removeClass(classForHide);
            } else {
            }

            if ($("#frm_field_706_container").hasClass(classForHide)) {
            } else {
              $("#frm_field_706_container").addClass(classForHide);
            }

            if ($("#frm_field_707_container").hasClass(classForHide)) {
            } else {
              $("#frm_field_707_container").addClass(classForHide);
            }
          }
          //t,d,r status checking
          var empstatus = data.EmployeeStatus;
          console.log(empstatus);
          // 1. Find the submit button within the form.
          var submitButton = $(this).find(":submit");
          if (empstatus === "T") {
            $(".showTDRerror").show();
            $(".frm_final_submit").hide();
          } else if (empstatus === "R") {
            $(".showTDRerror").show();
            $(".frm_final_submit").hide();
          } else if (empstatus === "D") {
            $(".showTDRerror").show();
            $(".frm_final_submit").hide();
          } else if (empstatus === "Terminated") {
            $(".showTDRerror").show();
            $(".frm_final_submit").hide();
          } else {
            //$(".showTDRerror").hide();
            $(".frm_final_submit").show();
            return true;
          }

          // Populate the hidden field that help to populate other fields in change event (Wireless Mobile Number)
          $("#field_i3piv3").val(
            JSON.stringify(
              filterJSON(data, [
                "WirelessCarrier",
                "DeviceModel",
                "CarrierStatus",
                "LOSCostCentre",
                "Segmentation",
              ])
            )
          );
        }
      },
      error: function (err) {
        console.log(err);
      },
    });
  });
  //Transfer your personal number to DXC request
  $(".transfer-to-corporate-service-form").click(function (e) {
    e.preventDefault();
   
    $(".frm_final_submit").show();
    // Collect data
    const email = $("#field_tqbxh443345").val();
    $.ajax({
      url: ajaxurl,
      type: "POST",
      data: {
        action: "form_get_data",
        email,
      },
      success: function (response) {
        //console.log(response.data);
        if (response.success) {
          var data = response.data;
          if (
            $.isEmptyObject(data) ||
            Object.values(data).every((value) => value === "")
          ) {
            console.log("Response data is blank.");
             $(".showTDRerror").show();
            $(".showUpgradeRequest").show();
          } else {
            $(".showUpgradeRequest").hide();
             $(".showTDRerror").hide();
          }

          // Fill form fields
          $("#field_qh4icy2411543345").val(data.FirstName);
          $("#field_ocfup11443345").val(data.LastName);
          $("#field_3gz89_first").val(data.FirstName);
          $("#field_3gz89_last").val(data.LastName);
          //$("#field_az437").val(data.FirstName + " " + data.LastName);
          //$("#field_uwsz5").val(data.EmailAddress);

          //core id
          $("#field_48kzh").val(data.EmployeeId);
          //job level
          $("#field_fa0zh").val(data.EmployeeSubType);
          //service Type

          let serviceType = getFirstNonEmptyValue(data.ServiceType);
          let firstValidServiceType = serviceType || "No Carrier Available";
          $("#field_dyamk").val(firstValidServiceType);

          //EE company
          let eecompany = getFirstNonEmptyValue(data.EECompany);
         
          let firstValidEECompany = eecompany || "No EE company Available";
           //console.log("Welecome"+firstValidEECompany);
          $("#field_p5k15").val(firstValidEECompany);

          //manager information

          $("#field_596dg").val(
            data.ManagerFirstName + " " + data.ManagerLastName
          );
          $("#field_hrlng").val(data.ManagerEmailId);
          $("#field_xqkre").val(data.ManagerJobLevel);

          // Ppulate carrier  with first valid value
          let carriers = getFirstNonEmptyValue(data.WirelessCarrier);
          let firstValidCarrier = carriers || "No Carrier Available";
          $("#field_o8n3k").val(firstValidCarrier);

          //plan country code
          let subCountry = getFirstNonEmptyValue(data.SubscriptionCountry);
          let firstValidsubCountry = subCountry || "No Country Code Available";
          $("#field_48kdk").val(firstValidsubCountry);

          // poulate device model with first valid value
          let deviceModels = getFirstNonEmptyValue(data.DeviceModel);
          let firstValidDeviceModel =
            deviceModels || "No Device Model Available";
          $("#field_dj3ub").val(firstValidDeviceModel);

          let losCostCentres = getFirstNonEmptyValue(data.LOSCostCentre);
          let firstValidLosCostCentre =
            losCostCentres || "No Cost Centre Available";
          $("#field_ftgib33").val(firstValidLosCostCentre);

          // Populate the Wireless Mobile Number dropdown
          let subscriptionDropdown = $("#field_epjhi");
          subscriptionDropdown.empty(); // Clear existing options

          let subscriptionNumbers = data.SubscriptionNumber.split(",");
          //subscriptionDropdown.append(`<option value="">Select a Subscription</option>`); // Default option

          subscriptionNumbers.forEach(function (number) {
            subscriptionDropdown.append(
              `<option value="${number.trim()}">${number.trim()}</option>`
            );
          });

          var ContractExpirationDate = data.ContractExpirationDate;
          ContractExpirationDate = getFirstNonEmptyValue(
            ContractExpirationDate
          );
          console.log(ContractExpirationDate);

          if (ContractExpirationDate != " " && ContractExpirationDate != null) {
            var date = new Date(ContractExpirationDate);

            // Format the date
            var day = date.getDate();
            var month = date.toLocaleString("default", { month: "long" });
            var year = date.getFullYear();

            var formattedDate = day + " " + month + ", " + year;

            console.log(month);
            if (month != "Invalid Date") {
              $("#field_w3bxr").val(formattedDate);
            } else {
              $("#field_w3bxr").val("");
            }

            if (date <= ContractExpirationDate) {
              $("#field_rgxop").val("No");
            } else {
              $("#field_rgxop").val("Yes");
            }
          } else {
            $("#field_w3bxr").val("");
            $("#field_rgxop").val("Yes");
          }

          // Show Mobile Device as per Segmentation
          let segmentation = data.Segmentation;
          const classForHide = "hide-on-load";

          if (segmentation && segmentation.toLowerCase() === "end users") {
            if ($("#frm_field_689_container").hasClass(classForHide)) {
              // $("#frm_field_689_container").removeClass(classForHide);
            } else {
              $("#frm_field_689_container").addClass(classForHide);
            }

            if ($("#frm_field_714_container").hasClass(classForHide)) {
              $("#frm_field_714_container").removeClass(classForHide);
            } else {
            }

            if ($("#frm_field_715_container").hasClass(classForHide)) {
            } else {
              $("#frm_field_715_container").addClass(classForHide);
            }
          } else if (
            segmentation &&
            segmentation.toLowerCase() === "end users - voice only"
          ) {
            if ($("#frm_field_689_container").hasClass(classForHide)) {
            } else {
              $("#frm_field_689_container").addClass(classForHide);
            }

            if ($("#frm_field_714_container").hasClass(classForHide)) {
            } else {
              $("#frm_field_714_container").addClass(classForHide);
            }

            if ($("#frm_field_715_container").hasClass(classForHide)) {
              $("#frm_field_715_container").removeClass(classForHide);
            } else {
            }
          } else if (
            segmentation &&
            segmentation.toLowerCase() === "telecom admin"
          ) {
            if ($("#frm_field_689_container").hasClass(classForHide)) {
              $("#frm_field_689_container").removeClass(classForHide);
            } else {
            }

            if ($("#frm_field_714_container").hasClass(classForHide)) {
            } else {
              $("#frm_field_714_container").addClass(classForHide);
            }

            if ($("#frm_field_715_container").hasClass(classForHide)) {
            } else {
              $("#frm_field_715_container").addClass(classForHide);
            }
          }
          //t,d,r status checking
          var empstatus = data.EmployeeStatus;
          console.log(empstatus);
          // 1. Find the submit button within the form.
          var submitButton = $(this).find(":submit");
          if (empstatus === "T") {
            $(".showTDRerror").show();
            $(".frm_final_submit").hide();
          } else if (empstatus === "R") {
            $(".showTDRerror").show();
            $(".frm_final_submit").hide();
          } else if (empstatus === "D") {
            $(".showTDRerror").show();
            $(".frm_final_submit").hide();
          } else if (empstatus === "Terminated") {
            $(".showTDRerror").show();
            $(".frm_final_submit").hide();
          } else {
            //$(".showTDRerror").hide();
            $(".frm_final_submit").show();
            return true;
          }

          // Populate the hidden field that help to populate other fields in change event (Wireless Mobile Number)
          $("#field_i3piv33").val(
            JSON.stringify(
              filterJSON(data, [
                "WirelessCarrier",
                "DeviceModel",
                "CarrierStatus",
                "LOSCostCentre",
                "Segmentation",
              ])
            )
          );
        }
      },
      error: function (err) {
        console.log(err);
      },
    });
  });
  //Transfer your DXC mobile subscription to personal account request
  $(".transfer-coorp-to-personal-device-form").click(function (e) {
    e.preventDefault();
    // Collect data
    const email = $("#field_tqbxh4433").val();
    $.ajax({
      url: ajaxurl,
      type: "POST",
      data: {
        action: "form_get_new_data",
        email,
      },
      success: function (response) {
        //console.log(response.data);

        if (response.success) {
          var data = response.data;
          if (
            $.isEmptyObject(data) ||
            Object.values(data).every((value) => value === "")
          ) {
            console.log("Response data is blank.");
            $(".showTDRerror").show();
          } else {
            $(".showTDRerror").hide();
          }

        //plan country code

          let plancountry = getFirstNonEmptyValue(data.Country);
          let firstValidSubscriptionCountry = plancountry || "No Country Available";

              if(firstValidSubscriptionCountry == 'Japan'){
                $(".tmsp_county_hidden > input").val(firstValidSubscriptionCountry).trigger("input").trigger("change");

                  $("#field_wiuew3433").val('');
                  $("#field_qh4icy24115433").val('');
                  $("#field_ocfup114433").val('');
                  $("#field_fwuja").val('');
                  $("#field_eyyq2").val('');
                  $("#field_154gu").val('');
                  $("#field_e8g0l").val('');
                  $("#field_i7x2h").val('');
                  $("#field_limtw").val('');
                  $("#field_dj3ub").val('');
                  $("#field_i3piv").val('');

                   let subscriptionDropdown = $("#field_a0all");
                    subscriptionDropdown.empty(); // Clear existing options
            
                return;
              }

          $("#field_wiuew3433").val(firstValidSubscriptionCountry).trigger("input").trigger("change");
           $(".tmsp_county_hidden > input").val(firstValidSubscriptionCountry).trigger("input").trigger("change");

          // Fill form fields
          $("#field_qh4icy24115433").val(data.FirstName);
          $("#field_ocfup114433").val(data.LastName);
          //$("#field_dn0ny").val(data.FirstName + " " + data.LastName);
          //$("#field_iqvf6").val(data.EmailAddress);

          //Job level
          $("#field_fwuja").val(data.EmployeeSubType);
          //core id
          $("#field_eyyq2").val(data.EmployeeId);
          //eecompany
          //$("#field_ov8mg").val(data.EECompany);
          // let eecompany = getFirstNonEmptyValue(data.EECompany);
          // let firstValidEEcompany = eecompany || "No Company Available";
          // $("#field_ov8mg").val(firstValidEEcompany);
          //manager information
          $("#field_154gu").val(
            data.ManagerFirstName + " " + data.ManagerLastName
          );
          $("#field_e8g0l").val(data.ManagerEmailId);
          $("#field_i7x2h").val(data.ManagerJobLevel);

          // Ppulate carrier  with first valid value
          let carriers = getFirstNonEmptyValue(data.WirelessCarrier);
          let firstValidCarrier = carriers || "No Carrier Available";
          $("#field_limtw").val(firstValidCarrier);

          

          // poulate device model with first valid value
          let deviceModels = getFirstNonEmptyValue(data.DeviceModel);
          let firstValidDeviceModel =
            deviceModels || "No Device Model Available";
          $("#field_dj3ub").val(firstValidDeviceModel);

          let losCostCentres = getFirstNonEmptyValue(data.LOSCostCentre);
          let firstValidLosCostCentre =
            losCostCentres || "No Cost Centre Available";
          $(".los_cost_centre input").val(firstValidLosCostCentre);

          // Populate the Wireless Mobile Number dropdown
          let subscriptionDropdown = $("#field_a0all");
          subscriptionDropdown.empty(); // Clear existing options

          let subscriptionNumbers = data.SubscriptionNumber.split(",");
          //subscriptionDropdown.append(`<option value="">Select a Subscription</option>`); // Default option

          // Create a Set from the array to automatically remove duplicates
          //const uniqueSubscriptions = [...new Set(subscriptionNumbers)];
          // uniqueSubscriptions.forEach(function (number) {
          //   subscriptionDropdown.append(
          //     `<option value="${number.trim()}">${number.trim()}</option>`
          //   );
          // });

              const isAdmin = $('body').hasClass('role_client_admin');

              $.each([...new Set(subscriptionNumbers)], function (_, number) {
                  const n = $.trim(number);

                  const displayNumber = isAdmin
                      ? n
                      : 'XXXX' + n.slice(4);

                  subscriptionDropdown.append(
                      `<option value="${n}">${displayNumber}</option>`
                  );
              });


          // role wise change
          var transfer1FormRole = $("#field_bs0p5").val();
          // var cancelformRoles = cancelFormRole.split(",");
          console.log(transfer1FormRole);

          if (
            transfer1FormRole == "13" ||
            transfer1FormRole == "8" ||
            transfer1FormRole == "8" ||
            transfer1FormRole == "8" ||
            transfer1FormRole == "Employees" ||
            transfer1FormRole == "Employees" ||
            transfer1FormRole == "Managers" ||
            transfer1FormRole == "Managers"
          ) {
            const transfer1userEmail = $("#field_u6w7j")
              .val()
              .toLowerCase()
              .trim();
            const transfer1givenEmail = $("#field_tqbxh4433")
              .val()
              .toLowerCase()
              .trim();

            $("#field_a0all option").each(function () {
              var $transfer1option = $(this);
              var transfer1originalText = $transfer1option.text();

              if (transfer1userEmail === transfer1givenEmail) {
                var transfer1maskedText = transfer1originalText;
              } else {
                var transfer1maskedText = transfer1originalText.replace(
                  /(\d{6})(\d+)/g,
                  function (match, p1, p2) {
                    return "xxxxxx" + p2;
                  }
                );
              }

              $transfer1option.text(transfer1maskedText);
            });
          }

          // end role wise change //

          // Populate the hidden field that help to populate other fields in change event (Wireless Mobile Number)
          $("#field_i3piv").val(
            JSON.stringify(
              filterJSON(data, [
                "WirelessCarrier",
                "DeviceModel",
                "CarrierStatus",
                "LOSCostCentre",
              ])
            )
          );
        }
      },
      error: function (err) {
        console.log(err);
      },
    });
  });

  $(document).on("change", "#field_uqo6m3433", function () {
    var subscriptionNumber = $(this).val();
    var index = $(this).find("option:selected").index();
    var otherData = $("#field_i3piv").val();
    var parseOtherData = JSON.parse(otherData);
    var CarrierStatus = parseOtherData.CarrierStatus.split(",");
    var WirelessCarrier = parseOtherData.WirelessCarrier.split(",");
    var DeviceModel = parseOtherData.DeviceModel.split(",");
    var losCostCentre = parseOtherData.LOSCostCentre.split(",");
    console.log(DeviceModel);
    //console.log(index);

    // now update relative fields
    $("#field_wiuew3433").val(WirelessCarrier[index]);
    $(".tmsp_county_hidden > input").val(SubscriptionCountry[index]).trigger("input").trigger("change");

    $("#field_dj3ub").val(DeviceModel[index]);
    $("#field_2ov21").val(CarrierStatus[index]);
    $(".los_cost_centre input").val(losCostCentre[index]);
  });
  $(".transfer-personal-to-coorp-device-form").click(function (e) {
    e.preventDefault();
    // Collect data
    const email = $("#field_tqbxh44334").val();
    $.ajax({
      url: ajaxurl,
      type: "POST",
      data: {
        action: "form_get_data",
        email,
      },
      success: function (response) {
        //console.log(response.data);

        if (response.success) {
          var data = response.data;
          // Fill form fields
          $("#field_qh4icy241154334").val(data.FirstName);
          $("#field_ocfup1144334").val(data.LastName);

          // Ppulate carrier  with first valid value
          let carriers = getFirstNonEmptyValue(data.WirelessCarrier);
          let firstValidCarrier = carriers || "No Carrier Available";
          $("#field_wiuew34333").val(firstValidCarrier);

          // Populate the Wireless Mobile Number dropdown
          let subscriptionDropdown = $("#field_uqo6m34333");
          subscriptionDropdown.empty(); // Clear existing options

          let subscriptionNumbers = data.SubscriptionNumber.split(",");
          //subscriptionDropdown.append(`<option value="">Select a Subscription</option>`); // Default option

          subscriptionNumbers.forEach(function (number) {
            subscriptionDropdown.append(
              `<option value="${number.trim()}">${number.trim()}</option>`
            );
          });

          // Populate the hidden field that help to populate other fields in change event (Wireless Mobile Number)
          $("#field_i3piv2").val(
            JSON.stringify(
              filterJSON(data, [
                "WirelessCarrier",
                "DeviceModel",
                "CarrierStatus",
                "LOSCostCentre",
              ])
            )
          );
        }
      },
      error: function (err) {
        console.log(err);
      },
    });
  });

  $(document).on("change", "#field_uqo6m34333", function () {
    var subscriptionNumber = $(this).val();
    var index = $(this).find("option:selected").index();
    var otherData = $("#field_i3piv2").val();
    var parseOtherData = JSON.parse(otherData);
    var CarrierStatus = parseOtherData.CarrierStatus.split(",");
    var WirelessCarrier = parseOtherData.WirelessCarrier.split(",");
    var DeviceModel = parseOtherData.DeviceModel.split(",");
    var losCostCentre = parseOtherData.LOSCostCentre.split(",");
    console.log(DeviceModel);
    //console.log(index);

    // now update relative fields
    $("#field_wiuew34333").val(WirelessCarrier[index]);
  });

  $(".temporary-suspension-form").click(function (e) {
    e.preventDefault();
    // Collect data
    const email = $(".user_email input").val();
    $.ajax({
      url: ajaxurl,
      type: "POST",
      data: {
        action: "form_get_data",
        email,
      },
      success: function (response) {
        //console.log(response.data);

        if (response.success) {
          var data = response.data;
          // Fill form fields

          if (
            $.isEmptyObject(data) ||
            Object.values(data).every((value) => value === "")
          ) {
            console.log("Response data is blank.");
            $(".showUpgradeRequest").show();
          } else {
            $(".showUpgradeRequest").hide();
          }
          $(".first_name input").val(data.FirstName);
          $(".last_name input").val(data.LastName);

          $(".manager_fname input").val(data.ManagerFirstName);
          $(".manager_lname input").val(data.ManagerLastName);
          $(".manager_email input").val(data.ManagerEmailId);

          // Ppulate carrier  with first valid value
          let carriers = getFirstNonEmptyValue(data.WirelessCarrier);
          let firstValidCarrier = carriers || "No Carrier Available";
          $(".carrier_name input").val(firstValidCarrier);

          // poulate device model with first valid value
          let deviceModels = getFirstNonEmptyValue(data.DeviceModel);
          let firstValidDeviceModel =
            deviceModels || "No Device Model Available";
          $(".device_model input").val(firstValidDeviceModel);

          let losCostCentres = getFirstNonEmptyValue(data.LOSCostCentre);
          let firstValidLosCostCentre =
            losCostCentres || "No Cost Centre Available";
          $(".los_cost_centre input").val(firstValidLosCostCentre);

          // Populate the Wireless Mobile Number dropdown
          let subscriptionDropdown = $("#field_uqo6m32");
          subscriptionDropdown.empty(); // Clear existing options

          let subscriptionNumbers = data.SubscriptionNumber.split(",");
          //subscriptionDropdown.append(`<option value="">Select a Subscription</option>`); // Default option
          // Create a Set from the array to automatically remove duplicates
          const uniqueSubscriptions = [...new Set(subscriptionNumbers)];
          uniqueSubscriptions.forEach(function (number) {
            subscriptionDropdown.append(
              `<option value="${number.trim()}">${number.trim()}</option>`
            );
          });

          // Populate Subscription status with first valid value
          let subscriptionStatus = getFirstNonEmptyValue(data.CarrierStatus);
          let firstValidSubscriptionStatus = subscriptionStatus || "";
          $(".subscription_status input").val(firstValidSubscriptionStatus);

          // Populate the hidden field that help to populate other fields in change event (Wireless Mobile Number)
          $("#field_62fgi").val(
            JSON.stringify(
              filterJSON(data, [
                "WirelessCarrier",
                "DeviceModel",
                "CarrierStatus",
                "LOSCostCentre",
              ])
            )
          );
        }
      },
      error: function (err) {
        console.log(err);
      },
    });
  });

  $(document).on("change", "#field_uqo6m32", function () {
    var subscriptionNumber = $(this).val();
    var index = $(this).find("option:selected").index();
    var otherData = $("#field_62fgi").val();
    var parseOtherData = JSON.parse(otherData);
    var CarrierStatus = parseOtherData.CarrierStatus.split(",");
    var WirelessCarrier = parseOtherData.WirelessCarrier.split(",");
    var DeviceModel = parseOtherData.DeviceModel.split(",");
    var losCostCentre = parseOtherData.LOSCostCentre.split(",");

    console.log(DeviceModel);
    //console.log(index);

    // now update relative fields
    $(".carrier_name input").val(WirelessCarrier[index]);
    $(".device_model input").val(DeviceModel[index]);
    $(".subscription_status input").val(CarrierStatus[index]);
    $(".los_cost_centre input").val(losCostCentre[index]);
  });

  //Reinstate mobile services request
  $(".unsuspend-form").click(function (e) {
    
    $(".frm_final_submit").show();
    e.preventDefault();
    // Collect data
    const email = $(".user_email input").val();
    $.ajax({
      url: ajaxurl,
      type: "POST",
      data: {
        action: "form_get_data",
        email,
      },
      success: function (response) {
        //console.log(response.data);

        if (response.success) {
          var data = response.data;

          if (
            $.isEmptyObject(data) ||
            Object.values(data).every((value) => value === "")
          ) {
            console.log("Response data is blank.");
             $(".showTDRerror").show();
            $(".showUpgradeRequest").show();
          } else {
            $(".showUpgradeRequest").hide();
             $(".showTDRerror").hide();
          }

          // Fill form fields
          $(".first_name input").val(data.FirstName);
          $(".last_name input").val(data.LastName);
          //$("#field_wymsr").val(data.FirstName + " " + data.LastName);
          //$("#field_l31ju").val(data.EmailAddress);

          //core id
          $("#field_mkwwc").val(data.EmployeeId);
          //job level
          $("#field_6feca").val(data.EmployeeSubType);
          //service Type

          let serviceType = getFirstNonEmptyValue(data.ServiceType);
          let firstValidServiceType = serviceType || "No Carrier Available";
          $("#field_dyamk").val(firstValidServiceType);

          //EE company
          let eecompany = getFirstNonEmptyValue(data.EECompany);
          let firstValidEECompany = eecompany || "No EE company Available";
          $("#field_hxf3i").val(firstValidEECompany);

          //manager information

          $("#field_2f9lt").val(
            data.ManagerFirstName + " " + data.ManagerLastName
          );
          $("#field_ht4km").val(data.ManagerEmailId);
          $("#field_ehs4y").val(data.ManagerJobLevel);

          // Ppulate carrier  with first valid value
          let carriers = getFirstNonEmptyValue(data.WirelessCarrier);
          let firstValidCarrier = carriers || "No Carrier Available";
          $(".carrier_name input").val(firstValidCarrier);

          // poulate device model with first valid value
          let deviceModels = getFirstNonEmptyValue(data.DeviceModel);
          let firstValidDeviceModel =
            deviceModels || "No Device Model Available";
          $(".device_model input").val(firstValidDeviceModel);

          // Populate the Wireless Mobile Number dropdown
          let subscriptionDropdown = $("#field_r12xl");
          subscriptionDropdown.empty(); // Clear existing options

          let subscriptionNumbers = data.SubscriptionNumber.split(",");
          //subscriptionDropdown.append(`<option value="">Select a Subscription</option>`); // Default option

          // Create a Set from the array to automatically remove duplicates
          const uniqueSubscriptions = [...new Set(subscriptionNumbers)];

          uniqueSubscriptions.forEach(function (number) {
            subscriptionDropdown.append(
              `<option value="${number.trim()}">${number.trim()}</option>`
            );
          });

          // Populate Subscription status with first valid value
          let subscriptionStatus = getFirstNonEmptyValue(data.CarrierStatus);
          let firstValidSubscriptionStatus = subscriptionStatus || "";
          $(".subscription_status input").val(firstValidSubscriptionStatus);
          //t,d,r status checking
          var empstatus = data.EmployeeStatus;
          console.log(empstatus);
          // 1. Find the submit button within the form.
          var submitButton = $(this).find(":submit");
          if (empstatus === "T") {
            $(".showTDRerror").show();
            $(".frm_final_submit").hide();
          } else if (empstatus === "R") {
            $(".showTDRerror").show();
            $(".frm_final_submit").hide();
          } else if (empstatus === "D") {
            $(".showTDRerror").show();
            $(".frm_final_submit").hide();
          } else if (empstatus === "Terminated") {
            $(".showTDRerror").show();
            $(".frm_final_submit").hide();
          } else {
            //$(".showTDRerror").hide();
            $(".frm_final_submit").show();
            return true;
          }

          // Populate the hidden field that help to populate other fields in change event (Wireless Mobile Number)
          $("#field_5x800").val(
            JSON.stringify(
              filterJSON(data, [
                "WirelessCarrier",
                "DeviceModel",
                "CarrierStatus",
                "LOSCostCentre",
              ])
            )
          );
        }
      },
      error: function (err) {
        console.log(err);
      },
    });
  });

  $(document).on("change", "#field_uqo6m3", function () {
    var subscriptionNumber = $(this).val();
    var index = $(this).find("option:selected").index();
    var otherData = $("#field_5x800").val();
    var parseOtherData = JSON.parse(otherData);
    var CarrierStatus = parseOtherData.CarrierStatus.split(",");
    var WirelessCarrier = parseOtherData.WirelessCarrier.split(",");
    var DeviceModel = parseOtherData.DeviceModel.split(",");
    var losCostCentre = parseOtherData.LOSCostCentre.split(",");
    console.log(DeviceModel);
    //console.log(index);

    // now update relative fields
    $(".carrier_name input").val(WirelessCarrier[index]);
    $(".device_model input").val(DeviceModel[index]);
    $(".subscription_status input").val(CarrierStatus[index]);
  });

  //Change mobile subscription owner request
  $(".change-my-mobile-form").click(function (e) {
    e.preventDefault();
    // Collect data
    const email = $("#field_tqbxh4432").val();
    $.ajax({
      url: ajaxurl,
      type: "POST",
      data: {
        action: "form_get_new_data",
        email,
      },
      success: function (response) {
        console.log(response.data);

        if (response.success) {
          var data = response.data;

          if (
            $.isEmptyObject(data) ||
            Object.values(data).every((value) => value === "")
          ) {
            console.log("Response data is blank.");
            $(".showTDRerror").show();
          } else {
            $(".showTDRerror").hide();
          }
          // Fill form fields
          $(".first_name input").val(data.FirstName);
          $(".last_name input").val(data.LastName);
          //$("#field_1u0ku").val(data.FirstName + " " + data.LastName);
          //$("#field_2201u").val(data.EmailAddress);

          //manager information
          $("#field_izvtv").val(
            data.ManagerFirstName + " " + data.ManagerLastName
          );
          $("#field_lpjvu").val(data.ManagerEmailId);
          $("#field_7goy5").val(data.ManagerJobLevel);
          //job level
          $("#field_t3qbo").val(data.EmployeeSubType);
          //core id
          $("#field_4oqgu").val(data.EmployeeId);
          //eecompany
          let eecompany = getFirstNonEmptyValue(data.EECompany);
          let firstValidCompany = eecompany || "No eecompany Available";
          $("#field_bgl7h").val(firstValidCompany);

          // Ppulate carrier  with first valid value
          let carriers = getFirstNonEmptyValue(data.WirelessCarrier);
          let firstValidCarrier = carriers || "No Carrier Available";
          $("#field_qnbln").val(firstValidCarrier);

          // poulate device model with first valid value
          let deviceModels = getFirstNonEmptyValue(data.DeviceModel);
          let firstValidDeviceModel =
            deviceModels || "No Device Model Available";
          $(".device_model input").val(firstValidDeviceModel);

          //plan country code

          let subCountry = getFirstNonEmptyValue(data.Country);
          let firstValidsubCountry = subCountry || "No Country Code Available";
          $("#field_wiuew3432").val(firstValidsubCountry);

          // Populate the Wireless Mobile Number dropdown
          let subscriptionDropdown = $("#field_1xhho");
          subscriptionDropdown.empty(); // Clear existing options

          let subscriptionNumbers = data.SubscriptionNumber.split(",");
          //subscriptionDropdown.append(`<option value="">Select a Subscription</option>`); // Default option

          subscriptionNumbers.forEach(function (number) {
            subscriptionDropdown.append(
              `<option value="${number.trim()}">${number.trim()}</option>`
            );
          });

          //change my mobile form role wise changes
          var changeFormRole = $("#field_hw4n2").val();
          // var cancelformRoles = cancelFormRole.split(",");
          console.log(changeFormRole);

          if (
            changeFormRole == "13" ||
            changeFormRole == "8" ||
            changeFormRole == "8" ||
            changeFormRole == "8" ||
            changeFormRole == "Employees" ||
            changeFormRole == "Employees" ||
            changeFormRole == "Managers" ||
            changeFormRole == "Managers"
          ) {
            const changeuserEmail = $("#field_kznoy")
              .val()
              .toLowerCase()
              .trim();
            const changegivenEmail = $("#field_tqbxh4432")
              .val()
              .toLowerCase()
              .trim();

            $("#field_1xhho option").each(function () {
              var $changeoption = $(this);
              var changeoriginalText = $changeoption.text();

              if (changeuserEmail === changegivenEmail) {
                var changemaskedText = changeoriginalText;
              } else {
                var changemaskedText = changeoriginalText.replace(
                  /(\d{6})(\d+)/g,
                  function (match, p1, p2) {
                    return "xxxxxx" + p2;
                  }
                );
              }

              $changeoption.text(changemaskedText);
            });
          }

          // end role wise change //

          // Populate Subscription status with first valid value
          let subscriptionStatus = getFirstNonEmptyValue(data.CarrierStatus);
          let firstValidSubscriptionStatus = subscriptionStatus || "";
          $(".subscription_status input").val(firstValidSubscriptionStatus);

          // Populate the hidden field that help to populate other fields in change event (Wireless Mobile Number)
          $("#field_isusu").val(
            JSON.stringify(
              filterJSON(data, [
                "WirelessCarrier",
                "DeviceModel",
                "CarrierStatus",
                "LOSCostCentre",
              ])
            )
          );
        }
      },
      error: function (err) {
        console.log(err);
      },
    });
  });

  $(document).on("change", "#field_uqo6m3432", function () {
    var subscriptionNumber = $(this).val();
    var index = $(this).find("option:selected").index();
    var otherData = $("#field_isusu").val();
    var parseOtherData = JSON.parse(otherData);
    var CarrierStatus = parseOtherData.CarrierStatus.split(",");
    var WirelessCarrier = parseOtherData.WirelessCarrier.split(",");
    var DeviceModel = parseOtherData.DeviceModel.split(",");
    var losCostCentre = parseOtherData.LOSCostCentre.split(",");
    console.log(DeviceModel);
    //console.log(index);

    // now update relative fields
    $(".carrier_name input").val(WirelessCarrier[index]);
    $(".device_model input").val(DeviceModel[index]);
    $(".subscription_status input").val(CarrierStatus[index]);
  });

  $(".replace-sim-form").click(function (e) {
    e.preventDefault();
    // Collect data
    const email = $(".user_email input").val();
    $.ajax({
      url: ajaxurl,
      type: "POST",
      data: {
        action: "form_get_data",
        email,
      },
      success: function (response) {
        //console.log(response.data);

        if (response.success) {
          var data = response.data;
          if (
            $.isEmptyObject(data) ||
            Object.values(data).every((value) => value === "")
          ) {
            console.log("Response data is blank.");
            $(".showUpgradeRequest").show();
          } else {
            $(".showUpgradeRequest").hide();
          }
          // Fill form fields
          $(".first_name input").val(data.FirstName);
          $(".last_name input").val(data.LastName);
          //$(".los_cost_centre input").val(data.CostCentre);

          $(".manager_fname input").val(data.ManagerFirstName);
          $(".manager_lname input").val(data.ManagerLastName);
          $(".manager_email input").val(data.ManagerEmailId);

          let losCostCentres = getFirstNonEmptyValue(data.LOSCostCentre);
          let firstValidLosCostCentre =
            losCostCentres || "No Cost Centre Available";
          $(".los_cost_centre input").val(firstValidLosCostCentre);

          // Ppulate carrier  with first valid value
          let carriers = getFirstNonEmptyValue(data.WirelessCarrier);
          let firstValidCarrier = carriers || "No Carrier Available";
          $(".carrier_name input").val(firstValidCarrier);

          // poulate device model with first valid value
          let deviceModels = getFirstNonEmptyValue(data.DeviceModel);
          let firstValidDeviceModel =
            deviceModels || "No Device Model Available";
          $(".device_model input").val(firstValidDeviceModel);

          // Populate the Wireless Mobile Number dropdown
          let subscriptionDropdown = $("#field_h803a2");
          subscriptionDropdown.empty(); // Clear existing options

          let subscriptionNumbers = data.SubscriptionNumber.split(",");
          //subscriptionDropdown.append(`<option value="">Select a Subscription</option>`); // Default option

          subscriptionNumbers.forEach(function (number) {
            subscriptionDropdown.append(
              `<option value="${number.trim()}">${number.trim()}</option>`
            );
          });

          $("#field_v2s1m2").val(
            JSON.stringify(
              filterJSON(data, [
                "WirelessCarrier",
                "DeviceModel",
                "CarrierStatus",
                "LOSCostCentre",
              ])
            )
          );
        }
      },
      error: function (err) {
        console.log(err);
      },
    });
  });
  //Replace existing SIM request
  $(".activate-existing-device-form").click(function (e) {
    //alert('ddd');
    e.preventDefault();
    // Collect data
    const email = $("#field_tqbxh3").val();
    $.ajax({
      url: ajaxurl,
      type: "POST",
      data: {
        action: "form_get_data",
        email,
      },
      success: function (response) {
        //console.log(response.data);

        if (response.success) {
          var data = response.data;

          if (
            $.isEmptyObject(data) ||
            Object.values(data).every((value) => value === "")
          ) {
            console.log("Response data is blank.");
            $(".showTDRerror").show();
          } else {
            $(".showTDRerror").hide();
          }
          //service type changes

          // Fill form fields
          $(".first_name input").val(data.FirstName);
          $(".last_name input").val(data.LastName);
          $("#field_uuc2u").val(data.FirstName);
          $("#field_s54ah").val(data.LastName);

          //manager information
          $("#field_v6fch").val(
            data.ManagerFirstName + " " + data.ManagerLastName
          );
          $("#field_vdmee").val(data.ManagerEmailId);
          $("#field_sz388").val(data.ManagerJobLevel);
          //job level
          $("#field_nt0j8").val(data.EmployeeSubType);
          //core id
          $("#field_s0h6k").val(data.EmployeeId);
          //eecompany
          let eecompany = getFirstNonEmptyValue(data.EECompany);
          let firstValidCompany = eecompany || "No eecompany Available";
          $("#field_awprv").val(firstValidCompany);

          let losCostCentres = getFirstNonEmptyValue(data.LOSCostCentre);
          let firstValidLosCostCentre =
            losCostCentres || "No Cost Centre Available";
          $(".los_cost_centre input").val(firstValidLosCostCentre);

          // Ppulate carrier  with first valid value
          let carriers = getFirstNonEmptyValue(data.WirelessCarrier);
          let firstValidCarrier = carriers || "No Carrier Available";
          $("#field_8kvef").val(firstValidCarrier);

          //plan country code
          let countrycode = getFirstNonEmptyValue(data.SubscriptionCountry);
          let firstValidCountry = countrycode || "No countrycode Available";
          $("#field_a1ehs").val(firstValidCountry);

          //ServiceType
          let serviceType = getFirstNonEmptyValue(data.ServiceType);
          let firstValidServiceType = serviceType || "No serviceType Available";
          $("#field_jq1th").val(firstValidServiceType);

          //service type related changes
          //replace sim form
          //field_35yo6 field_8noej
          console.log(serviceType);
          if (serviceType === "Smartphone Voice+Data" || serviceType === "Mobile voice/data") {
              console.log(serviceType,"show both");
            $("#frm_field_845_container").show();
            $("#frm_field_848_container").show();
          } else {
           $("#frm_field_845_container").hide();
           $("#frm_field_848_container").hide();
          }
          if (serviceType === "Data Only") {
            $("#frm_field_1047_container").show();
          } else {
            $("#frm_field_1047_container").hide();
          
          }
         

          // poulate device model with first valid value
          let deviceModels = getFirstNonEmptyValue(data.DeviceModel);
          let firstValidDeviceModel =
            deviceModels || "No Device Model Available";
          $(".device_model input").val(firstValidDeviceModel);

          // Populate the Wireless Mobile Number dropdown
          let subscriptionDropdown = $("#field_x8zri");
          subscriptionDropdown.empty(); // Clear existing options

          let subscriptionNumbers = data.SubscriptionNumber.split(",");
          //subscriptionDropdown.append(`<option value="">Select a Subscription</option>`); // Default option

          subscriptionNumbers.forEach(function (number) {
            subscriptionDropdown.append(
              `<option value="${number.trim()}">${number.trim()}</option>`
            );
          });

          // role wise change
          var replaceFormRole = $("#field_moi9j").val();
          // var cancelformRoles = cancelFormRole.split(",");
          console.log(replaceFormRole);

          if (
            replaceFormRole == "13" ||
            replaceFormRole == "8" ||
            replaceFormRole == "8" ||
            replaceFormRole == "8" ||
            replaceFormRole == "Employees" ||
            replaceFormRole == "Employees" ||
            replaceFormRole == "Managers" ||
            replaceFormRole == "Managers"
          ) {
            const replaceuserEmail = $("#field_7hrhi")
              .val()
              .toLowerCase()
              .trim();
            const replacegivenEmail = $("#field_tqbxh3")
              .val()
              .toLowerCase()
              .trim();

            $("#field_x8zri option").each(function () {
              var $replaceoption = $(this);
              var replaceoriginalText = $replaceoption.text();

              if (replaceuserEmail === replacegivenEmail) {
                var replacemaskedText = replaceoriginalText;
              } else {
                var replacemaskedText = replaceoriginalText.replace(
                  /(\d{6})(\d+)/g,
                  function (match, p1, p2) {
                    return "xxxxxx" + p2;
                  }
                );
              }

              $replaceoption.text(replacemaskedText);
            });
          }

          // end role wise change //

          $("#field_v2s1m2").val(
            JSON.stringify(
              filterJSON(data, [
                "WirelessCarrier",
                "DeviceModel",
                "CarrierStatus",
                "LOSCostCentre",
              ])
            )
          );
        }
      },
      error: function (err) {
        console.log(err);
      },
    });
  });
  //Transfer your personal number to DXC
  // change of country
  $(document).on("change", "#field_pxyrh", function () {
    var country = $("#field_pxyrh").val();
    //var country = $(this).find("option:selected").val();
    $.ajax({
      url: ajaxurl,
      type: "POST",
      data: {
        action: "form_get_data_with_country",
        country,
      },
      success: function (response) {
        if (response.success) {
          var data1 = response.data[0];
          // console.log("transfer", data);
          if (data1.WirelessCarriers != "") {
            let carrierDropdown = $("#field_zwuho");
            carrierDropdown.empty(); // Clear existing options
            let carrierOptions = data1.WirelessCarriers.split(",");
            console.log(carrierOptions);

            carrierOptions.forEach(function (number) {
              carrierDropdown.append(
                `<option value="${number.trim()}">${number.trim()}</option>`
              );
            });
          } else {
            console.log("transfer no data for carrier");
            let carrierDropdown = $("#field_zwuho");
            carrierDropdown.empty();
            // Get the currently selected value
            let selectedValue = $("#field_pxyrh").val();

            // 3. Define the logic for the new value of select2
            let newSelect2Value = "";

            // 2. Check if the selected value is 'abc'
            if (selectedValue === "United States") {
              // Define the new option HTML string
              // NOTE: You'll likely want to set unique text/value for the new option
              let newOption =
                '<option value="AT&T">AT&T</option><option value="Verizon">Verizon</option>';

              // 3. Append the new option to the target select box
              $("#field_zwuho").append(newOption);

              // Optional: Alert the user or log to the console
              console.log(
                "New option appended to #targetSelect because 'abc' was selected."
              );
            } else if (selectedValue === "Greece") {
              let newOption = '<option value="Vodafone">Vodafone</option>';

              // 3. Append the new option to the target select box
              $("#field_zwuho").append(newOption);

              newSelect2Value = "Vodafone";
            } else if (selectedValue === "Hong Kong") {
              let newOption = '<option value="Hutchison">Hutchison</option>';

              // 3. Append the new option to the target select box
              $("#field_zwuho").append(newOption);

              newSelect2Value = "Hutchison";
            } else if (selectedValue === "Isreal") {
              let newOption = '<option value="Cellcom">Cellcom</option>';

              // 3. Append the new option to the target select box
              $("#field_zwuho").append(newOption);

              newSelect2Value = "Cellcom";
            } else if (selectedValue === "New Zealand") {
              let newOption = '<option value="One NZ">One NZ</option>';

              // 3. Append the new option to the target select box
              $("#field_zwuho").append(newOption);

              newSelect2Value = "One NZ";
            } else if (selectedValue === "United Kingdom") {
              let newOption = '<option value="Vodafone">Vodafone</option>';

              // 3. Append the new option to the target select box
              $("#field_zwuho").append(newOption);

              newSelect2Value = "Vodafone";
            } else {
            }
          }
        }
      },
    });
  });
  // new device
  // change of country
  $(document).on("change", "#field_ldmhl", function () {
    var country = $("#field_ldmhl").val();
    //var country = $(this).find("option:selected").val();
    $.ajax({
      url: ajaxurl,
      type: "POST",
      data: {
        action: "form_get_data_with_country",
        country,
      },
      success: function (response) {
        if (response.success) {
          var data1 = response.data[0];
          console.log("transfer", data1.WirelessCarriers);

          if (data1.WirelessCarriers != "") {
            let carrierDropdown = $("#field_ef03u");
            carrierDropdown.empty(); // Clear existing options
            let carrierOptions = data1.WirelessCarriers.split(",");
            console.log(carrierOptions);

            carrierOptions.forEach(function (number) {
              carrierDropdown.append(
                `<option value="${number.trim()}">${number.trim()}</option>`
              );
            });
          } else {
            console.log("new no data for carrier");
            let carrierDropdown = $("#field_ef03u");
            carrierDropdown.empty();
            // Get the currently selected value
            let selectedValue = $("#field_ldmhl").val();

            // 3. Define the logic for the new value of select2
            let newSelect2Value = "";

            // 2. Check if the selected value is 'abc'
            if (selectedValue === "United States") {
              // Define the new option HTML string
              // NOTE: You'll likely want to set unique text/value for the new option
              let newOption =
                '<option value="AT&T">AT&T</option><option value="Verizon">Verizon</option>';

              // 3. Append the new option to the target select box
              $("#field_ef03u").append(newOption);

              // Optional: Alert the user or log to the console
              console.log(
                "New option appended to #targetSelect because 'abc' was selected."
              );
            } else if (selectedValue === "Greece") {
              let newOption = '<option value="Vodafone">Vodafone</option>';

              // 3. Append the new option to the target select box
              $("#field_ef03u").append(newOption);

              newSelect2Value = "Vodafone";
            } else if (selectedValue === "Hong Kong") {
              let newOption = '<option value="Hutchison">Hutchison</option>';

              // 3. Append the new option to the target select box
              $("#field_ef03u").append(newOption);

              newSelect2Value = "Hutchison";
            } else if (selectedValue === "Isreal") {
              let newOption = '<option value="Cellcom">Cellcom</option>';

              // 3. Append the new option to the target select box
              $("#field_ef03u").append(newOption);

              newSelect2Value = "Cellcom";
            } else if (selectedValue === "New Zealand") {
              let newOption = '<option value="One NZ">One NZ</option>';

              // 3. Append the new option to the target select box
              $("#field_ef03u").append(newOption);

              newSelect2Value = "One NZ";
            } else if (selectedValue === "United Kingdom") {
              let newOption = '<option value="Vodafone">Vodafone</option>';

              // 3. Append the new option to the target select box
              $("#field_ef03u").append(newOption);

              newSelect2Value = "Vodafone";
            } else {
            }
          }
        }
      },
    });
  });
  //Reinstate mobile services request
  // change of country
  $(document).on("change", "#field_enqec", function () {
    var country = $("#field_enqec").val();
    //var country = $(this).find("option:selected").val();
    $.ajax({
      url: ajaxurl,
      type: "POST",
      data: {
        action: "form_get_data_with_country",
        country,
      },
      success: function (response) {
        if (response.success) {
          var data1 = response.data[0];
          console.log("transfer", data1.WirelessCarriers);
          if (data1.WirelessCarriers != "") {
            let carrierDropdown = $("#field_oqieo");
            carrierDropdown.empty(); // Clear existing options
            let carrierOptions = data1.WirelessCarriers.split(",");
            //console.log(carrierOptions);

            carrierOptions.forEach(function (number) {
              carrierDropdown.append(
                `<option value="${number.trim()}">${number.trim()}</option>`
              );
            });
          } else {
            // Get the currently selected value
            let selectedValue = $("#field_enqec").val();
            let carrierDropdown = $("#field_oqieo");
            carrierDropdown.empty(); // Clear existing options

            // 3. Define the logic for the new value of select2
            let newSelect2Value = "";

            // 2. Check if the selected value is 'abc'
            if (selectedValue === "United States") {
              // Define the new option HTML string
              // NOTE: You'll likely want to set unique text/value for the new option
              let newOption =
                '<option value="AT&T">AT&T</option><option value="Verizon">Verizon</option>';

              // 3. Append the new option to the target select box
              $("#field_oqieo").append(newOption);

              // Optional: Alert the user or log to the console
              console.log(
                "New option appended to #targetSelect because 'abc' was selected."
              );
            } else if (selectedValue === "Greece") {
              let newOption = '<option value="Vodafone">Vodafone</option>';

              // 3. Append the new option to the target select box
              $("#field_oqieo").append(newOption);

              newSelect2Value = "Vodafone";
            } else if (selectedValue === "Hong Kong") {
              let newOption = '<option value="Hutchison">Hutchison</option>';

              // 3. Append the new option to the target select box
              $("#field_oqieo").append(newOption);

              newSelect2Value = "Hutchison";
            } else if (selectedValue === "Isreal") {
              let newOption = '<option value="Cellcom">Cellcom</option>';

              // 3. Append the new option to the target select box
              $("#field_oqieo").append(newOption);

              newSelect2Value = "Cellcom";
            } else if (selectedValue === "New Zealand") {
              let newOption = '<option value="One NZ">One NZ</option>';

              // 3. Append the new option to the target select box
              $("#field_oqieo").append(newOption);

              newSelect2Value = "One NZ";
            } else if (selectedValue === "United Kingdom") {
              let newOption = '<option value="Vodafone">Vodafone</option>';

              // 3. Append the new option to the target select box
              $("#field_oqieo").append(newOption);

              newSelect2Value = "Vodafone";
            } else {
            }
          }
        }
      },
    });
  });

  // //new employee name
  // $(".activate-existing-device-form-increase-data").click(function (e) {
  //   //alert('ee');
  //   e.preventDefault();
  //   // Collect data
  //   const email = $("#field_mtvgp").val();
  //   $.ajax({
  //     url: ajaxurl,
  //     type: "POST",
  //     data: {
  //       action: "form_get_data",
  //       email,
  //     },
  //     success: function (response) {
  //       console.log(response.data);

  //       if (response.success) {
  //         var data = response.data;

  //         if (
  //           $.isEmptyObject(data) ||
  //           Object.values(data).every((value) => value === "")
  //         ) {
  //           console.log("Response data is blank.");
  //           $(".showTDRerror").show();
  //         } else {
  //           $(".showTDRerror").hide();
  //         }
  //         // Fill form fields
  //         $("#field_9vb8x").val(data.FirstName);
  //         $("#field_jikfe").val(data.LastName);
  //       }
  //     },
  //     error: function (err) {
  //       console.log(err);
  //     },
  //   });
  // });

  //Increase Data for your current mobile subscription request
  $(".activate-existing-device-form-increase-data").click(function (e) {
    //alert('ee');
    e.preventDefault();
    // Collect data
    const email = $("#field_p0ub83").val();
    $.ajax({
      url: ajaxurl,
      type: "POST",
      data: {
        action: "form_get_data",
        email,
      },
      success: function (response) {
        //console.log(response.data);

        if (response.success) {
          var data = response.data;

          if (
            $.isEmptyObject(data) ||
            Object.values(data).every((value) => value === "")
          ) {
            console.log("Response data is blank.");
            $(".showTDRerror").show();
          } else {
            $(".showTDRerror").hide();
          }
          // Fill form fields
          $("#field_qh4icy2411").val(data.FirstName);
          $("#field_ocfup11").val(data.LastName);
          //$("#field_7u8nx").val(data.FirstName + " " + data.LastName);
          //$("#field_q4gs5").val(data.EmailAddress);

          //core id
          $("#field_ke48h").val(data.EmployeeId);
          //job level
          $("#field_s3ig5").val(data.EmployeeSubType);
          //service Type

          let serviceType = getFirstNonEmptyValue(data.ServiceType);
          let firstValidServiceType = serviceType || "No Carrier Available";
          $("#field_dyamk").val(firstValidServiceType);

          //EE company
          let eecompany = getFirstNonEmptyValue(data.EECompany);
          let firstValidEECompany = eecompany || "No EE company Available";
          $("#field_hl9q0").val(firstValidEECompany);

          //plan country
          let plancountry = getFirstNonEmptyValue(data.SubscriptionCountry);
          let firstValidPlanCountry =
            plancountry || "No plancountry  Available";
          $("#field_v180f").val(firstValidPlanCountry);

          //manager information

          $("#field_1m07r").val(
            data.ManagerFirstName + " " + data.ManagerLastName
          );
          $("#field_x2hoe").val(data.ManagerEmailId);
          $("#field_nyz4n").val(data.ManagerJobLevel);

          // Ppulate carrier  with first valid value
          let carriers = getFirstNonEmptyValue(data.WirelessCarrier);
          let firstValidCarrier = carriers || "No Carrier Available";
          $("#field_3vf0v").val(firstValidCarrier);

          let losCostCentres = getFirstNonEmptyValue(data.LOSCostCentre);
          let firstValidLosCostCentre =
            losCostCentres || "No Cost Centre Available";
          $("#field_rhb1e").val(firstValidLosCostCentre);

          // poulate device model with first valid value
          let deviceModels = getFirstNonEmptyValue(data.DeviceModel);
          let firstValidDeviceModel =
            deviceModels || "No Device Model Available";
          $(".device_model input").val(firstValidDeviceModel);

          // Populate the Wireless Mobile Number dropdown
          let subscriptionDropdown = $("#field_ndbem");
          subscriptionDropdown.empty(); // Clear existing options

          let subscriptionNumbers = data.SubscriptionNumber.split(",");
          //subscriptionDropdown.append(`<option value="">Select a Subscription</option>`); // Default option

          subscriptionNumbers.forEach(function (number) {
            subscriptionDropdown.append(
              `<option value="${number.trim()}">${number.trim()}</option>`
            );
          });
          //role wise change
          var increaseFormRole = $("#field_4al2o").val();
          console.log(increaseFormRole);

          if (
            increaseFormRole == "13" ||
            increaseFormRole == "8" ||
            increaseFormRole == "Employees" ||
            increaseFormRole == "Managers"
          ) {
            const increaseuserEmail = $("#field_dyw9s")
              .val()
              .toLowerCase()
              .trim();
            const increasegivenEmail = $("#field_p0ub83")
              .val()
              .toLowerCase()
              .trim();

            $("#field_ndbem option").each(function () {
              var $increaseoption = $(this);
              var increaseoriginalText = $increaseoption.text();

              if (increaseuserEmail === increasegivenEmail) {
                var increasemaskedText = increaseoriginalText;
              } else {
                var increasemaskedText = increaseoriginalText.replace(
                  /(\d{6})(\d+)/g,
                  function (match, p1, p2) {
                    return "xxxxxx" + p2;
                  }
                );
              }

              $increaseoption.text(increasemaskedText);
            });
          }
          // end role wise change //

          $("#field_v2s1m2").val(
            JSON.stringify(
              filterJSON(data, [
                "WirelessCarrier",
                "DeviceModel",
                "CarrierStatus",
                "LOSCostCentre",
              ])
            )
          );
        }
      },
      error: function (err) {
        console.log(err);
      },
    });
  });

  //Increase Data for your current mobile subscription request
  $(document).on("change", "#field_ndbem", function () {
    var subscriptionNumber = $(this).val();
    console.log("Selected subscription " + subscriptionNumber);
    //console.log("subscription array",subscriptionNumbers);
    var email = $("#field_p0ub83").val();
    var userRole = $("#field_4al2o").val();
    var index = $(this).find("option:selected").index();
    $.ajax({
      url: ajaxurl,
      type: "POST",
      data: {
        action: "form_get_data",
        email,
      },
      success: function (response) {
        console.log(response.data, "increase");

        if (response.success) {
          var data = response.data;
          if (userRole === "Client Admins" || userRole === "Employees") {
            index = index - 1;
          }

          console.log(index);

          var WirelessCarrier = data.WirelessCarrier.split(",");
          var SubscriptionCountry = data.SubscriptionCountry.split(",");

          // now update relative fields
          console.log(WirelessCarrier[index]);
          console.log(SubscriptionCountry[index]);

          $("#field_3vf0v").val(WirelessCarrier[index]);
          $("#field_v180f").val(SubscriptionCountry[index]);
          // );
        }
      },
    });
  });

  //reassign-first-form
  //Existing mobile subscription not working request

  $(".reassign-first-form").click(function (e) {
    e.preventDefault();
    // Collect data
    const email = $("#field_tqbxh44").val();
    $.ajax({
      url: ajaxurl,
      type: "POST",
      data: {
        action: "form_get_data",
        email,
      },
      success: function (response) {
        //console.log(response.data);

        if (response.success) {
          var data = response.data;

          if (
            $.isEmptyObject(data) ||
            Object.values(data).every((value) => value === "")
          ) {
            console.log("Response data is blank.");
            $(".showTDRerror").show();
          } else {
            $(".showTDRerror").hide();
          }

          // Fill form fields
          $(".first_name input").val(data.FirstName);
          $(".last_name input").val(data.LastName);
          //$("#field_qfoay").val(data.FirstName + " " + data.LastName);
          //$("#field_60p5i").val(data.EmailAddress);

          //core id
          $("#field_w4icf").val(data.EmployeeId);
          //job level
          $("#field_5mgvb").val(data.EmployeeSubType);
          //service Type

          let serviceType = getFirstNonEmptyValue(data.ServiceType);
          let firstValidServiceType = serviceType || "No Carrier Available";
          $("#field_dyamk").val(firstValidServiceType);

          //EE company
          let eecompany = getFirstNonEmptyValue(data.EECompany);
          let firstValidEECompany = eecompany || "No EE company Available";
          $("#field_x3f79").val(firstValidEECompany);

          //plan country
          let plancountry = getFirstNonEmptyValue(data.SubscriptionCountry);
          let firstValidPlanCountry =
            plancountry || "No plancountry  Available";
          $("#field_v180f").val(firstValidPlanCountry);

          //manager information

          $("#field_vnyfb").val(
            data.ManagerFirstName + " " + data.ManagerLastName
          );
          $("#field_6gkga").val(data.ManagerEmailId);
          $("#field_dbth0").val(data.ManagerJobLevel);

          let losCostCentres = getFirstNonEmptyValue(data.LOSCostCentre);
          let firstValidLosCostCentre =
            losCostCentres || "No Cost Centre Available";
          $("#field_by6se").val(firstValidLosCostCentre);

          // Ppulate carrier  with first valid value
          let carriers = getFirstNonEmptyValue(data.WirelessCarrier);
          let firstValidCarrier = carriers || "No Carrier Available";
          $("#field_o8n3k").val(firstValidCarrier);
          //plan country code
          //field_48kdk
          let subCountry = getFirstNonEmptyValue(data.SubscriptionCountry);
          let firstValidsubCountry = subCountry || "No Country Code Available";
          $("#field_48kdk").val(firstValidsubCountry);

          // poulate device model with first valid value
          let deviceModels = getFirstNonEmptyValue(data.DeviceModel);
          let firstValidDeviceModel =
            deviceModels || "No Device Model Available";
          $(".device_model input").val(firstValidDeviceModel);

          // Populate the Wireless Mobile Number dropdown
          let subscriptionDropdown = $("#field_3f62a");
          subscriptionDropdown.empty(); // Clear existing options

          let subscriptionNumbers = data.SubscriptionNumber.split(",");
          //subscriptionDropdown.append(`<option value="">Select a Subscription</option>`); // Default option

          subscriptionNumbers.forEach(function (number) {
            subscriptionDropdown.append(
              `<option value="${number.trim()}">${number.trim()}</option>`
            );
          });
          //role wise change
          var ExistingFormRole = $("#field_smjad").val();
          console.log(ExistingFormRole);

          if (
            ExistingFormRole == "13" ||
            ExistingFormRole == "8" ||
            ExistingFormRole == "Employees" ||
            ExistingFormRole == "Managers"
          ) {
            const ExistinguserEmail = $("#field_bqlt2")
              .val()
              .toLowerCase()
              .trim();
            const ExistinggivenEmail = $("#field_tqbxh44")
              .val()
              .toLowerCase()
              .trim();

            $("#field_3f62a option").each(function () {
              var $Existingoption = $(this);
              var ExistingoriginalText = $Existingoption.text();

              if (ExistinguserEmail === ExistinggivenEmail) {
                var ExistingmaskedText = ExistingoriginalText;
              } else {
                var ExistingmaskedText = ExistingoriginalText.replace(
                  /(\d{6})(\d+)/g,
                  function (match, p1, p2) {
                    return "xxxxxx" + p2;
                  }
                );
              }

              $Existingoption.text(ExistingmaskedText);
            });
          }
          // end role wise change //

          // Populate Subscription status with first valid value
          let subscriptionStatus = getFirstNonEmptyValue(data.CarrierStatus);
          let firstValidSubscriptionStatus = subscriptionStatus || "";
          $(".subscription_status input").val(firstValidSubscriptionStatus);

          // Populate cost center dropdown
          let costCentreDropdown = $("#field_mib3l");
          costCentreDropdown.empty(); // Clear existing options

          // Populate the hidden field that help to populate other fields in change event (Wireless Mobile Number)
          $("#field_wurdm").val(
            JSON.stringify(
              filterJSON(data, [
                "WirelessCarrier",
                "DeviceModel",
                "CarrierStatus",
                "LOSCostCentre",
              ])
            )
          );
        }
      },
      error: function (err) {
        console.log(err);
      },
    });
  });

  $(document).on("change", "#field_uqo6m34", function () {
    var subscriptionNumber = $(this).val();
    var index = $(this).find("option:selected").index();
    var otherData = $("#field_wurdm").val();
    var parseOtherData = JSON.parse(otherData);
    var CarrierStatus = parseOtherData.CarrierStatus.split(",");
    var WirelessCarrier = parseOtherData.WirelessCarrier.split(",");
    var DeviceModel = parseOtherData.DeviceModel.split(",");
    var losCostCentre = parseOtherData.LOSCostCentre.split(",");
    console.log(DeviceModel);
    //console.log(index);

    // now update relative fields
    $(".carrier_name input").val(WirelessCarrier[index]);
    $(".device_model input").val(DeviceModel[index]);
    $(".subscription_status input").val(CarrierStatus[index]);
    $(".los_cost_centre input").val(losCostCentre[index]);
  });

  $(".reassign-second-form").click(function (e) {
    e.preventDefault();
    // Collect data
    const email = $(".assign_user_email input").val();
    $.ajax({
      url: ajaxurl,
      type: "POST",
      data: {
        action: "form_get_data",
        email,
      },
      success: function (response) {
        //console.log(response.data);

        if (response.success) {
          var data = response.data;

          if (
            $.isEmptyObject(data) ||
            Object.values(data).every((value) => value === "")
          ) {
            console.log("Response data is blank.");
            $(".showUpgradeRequest2").show();
          } else {
            $(".showUpgradeRequest2").hide();
          }
          // Fill form fields
          $(".assign_first_name input").val(data.FirstName);
          $(".assign_last_name input").val(data.LastName);

          $(".assign_manager_fname input").val(data.ManagerFirstName);
          $(".assign_manager_lname input").val(data.ManagerLastName);
          $(".assign_manager_email input").val(data.ManagerEmailId);
          $("#field_y1nyf").val(data.CostCentre);

          // Populate cost center dropdown
          let costCentreDropdown = $("#field_mib3l");
          costCentreDropdown.empty(); // Clear existing options
        }
      },
      error: function (err) {
        console.log(err);
      },
    });
  });

  $(document).on("change", ".activate_car", function () {
    const carrier = $("#field_fvpr1").val();
    var device_type = $("#field_i7p4x").val();

    console.log(carrier);
    console.log(device_type);

    $.ajax({
      url: ajaxurl,
      type: "POST",
      data: {
        action: "form_get_data_with_carrier",
        carrier,
      },
      success: function (response) {
        //console.log(response.data);

        if (response.success) {
          //var data = response.data;

          var deviceType = device_type;

          var tcoPrice = [];
          $.each(response.data, function (index, item) {
            if (item.DeviceType === deviceType) {
              tcoPrice.push(item.TcoPrice);
            }
          });
          //console.log('TcoPrice for ' + deviceType + ':', tcoPrice[0]);
          $("#field_g54q3").val(parseFloat(tcoPrice[0]).toFixed(2));
          //console.log('TcoPrice for ' + deviceType + ':', tcoPrice);
        }
      },
      error: function (err) {
        console.log(err);
      },
    });

    // // now update relative fields
    // $(".carrier_name input").val(WirelessCarrier[index]);
    // $(".device_model input").val(DeviceModel[index]);
    // $(".subscription_status input").val(CarrierStatus[index]);
  });

  $(document).on("change", ".change_status", function () {
    var selectedValue = $(this).val();
    var ticketId = $(this).data("id");
    var selectElement = $(this); // Store the select element for later use

    Swal.fire({
      title: "Are you sure?",
      //text: 'You are about to change the status to: ' + selectedValue,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Confirm",
      cancelButtonText: "Cancel",
      html: `<label for="swal-note" style="display:block; text-align:left; margin-bottom:5px;">You are about to change the status to:  ${selectedValue}</label>
                <label for="swal-note" style="display:block; text-align:left; margin-bottom:5px;">Note:</label>
                <textarea id="swal-note" class="swal2-textarea" placeholder="Enter your note here..."></textarea>
            `,
      preConfirm: () => {
        const note = document.getElementById("swal-note").value.trim();
        if (!note) {
          Swal.showValidationMessage("Please enter your note");
        }
        return note; // return value will be passed to result.value
      },
    }).then((result) => {
      if (result.isConfirmed) {
        const note = result.value;

        // User confirmed, proceed with AJAX request
        $.ajax({
          url: ajaxurl, // WordPress AJAX handler
          type: "POST",
          data: {
            action: "ticket_approve_and_reject", // Your WordPress action hook
            ticket_id: ticketId,
            status: selectedValue,
            note,
          },
          success: function (response) {
            // console.log('Update successful:', response);
            selectedValue =
              selectedValue.charAt(0).toUpperCase() + selectedValue.slice(1);
            selectElement.hide().after(selectedValue); // Hide the select element
            Swal.fire("Success!", "Status has been updated.", "success");
          },
          error: function (errorThrown) {
            // console.log('Update failed:', errorThrown);
            Swal.fire(
              "Error!",
              "Something went wrong. Changes not saved.",
              "error"
            );
            // Optionally revert the select box to its previous value on error
            var previousValue = $selectElement.data("previous-value");
            if (previousValue) {
              $selectElement.val(previousValue);
            }
          },
        });
      } else if (result.dismiss === Swal.DismissReason.cancel) {
        // User cancelled, show "changes not done" message
        Swal.fire("Cancelled", "Changes were not applied.", "info");
        // Optionally revert the select box to its previous value
        var previousValue = $selectElement.data("previous-value");
        if (previousValue) {
          $selectElement.val(previousValue);
        }
      }
    });

    // Store the current value as the previous value for potential rollback
    $(this).data("previous-value", $(this).val());
  });

  $(document).on("click", ".ticket_status_change", function () {
    var selectedValue = $(this).data("val");
    var ticketId = $(this).parent().data("id");
    var selectElement = $(this); // Store the select element for later use

    Swal.fire({
      title: "Are you sure?",
      //text: 'You are about to change the status to: ' + selectedValue,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Confirm",
      cancelButtonText: "Cancel",
      html: `<strong>You are about to change the status to:  ${selectedValue}</strong>
                <label for="swal-note" style="display:block; text-align:left; margin-bottom:5px;">Note:</label>
                <textarea id="swal-note" class="swal2-textarea" placeholder="Enter your note here..."></textarea>
            `,
      preConfirm: () => {
        const note = document.getElementById("swal-note").value.trim();
        if (!note) {
          Swal.showValidationMessage("Please enter your note");
        }
        return note; // return value will be passed to result.value
      },
    }).then((result) => {
      if (result.isConfirmed) {
        const note = result.value;

        // User confirmed, proceed with AJAX request
        $.ajax({
          url: ajaxurl, // WordPress AJAX handler
          type: "POST",
          data: {
            action: "ticket_approve_and_reject", // Your WordPress action hook
            ticket_id: ticketId,
            status: selectedValue,
            note,
          },
          success: function (response) {
            // console.log('Update successful:', response);
            selectedValue =
              selectedValue.charAt(0).toUpperCase() + selectedValue.slice(1);
            selectElement.hide().after(selectedValue); // Hide the select element
            Swal.fire("Success!", "Status has been updated.", "success");
          },
          error: function (errorThrown) {
            // console.log('Update failed:', errorThrown);
            Swal.fire(
              "Error!",
              "Something went wrong. Changes not saved.",
              "error"
            );
            // Optionally revert the select box to its previous value on error
            var previousValue = $selectElement.data("previous-value");
            if (previousValue) {
              $selectElement.val(previousValue);
            }
          },
        });
      } else if (result.dismiss === Swal.DismissReason.cancel) {
        // User cancelled, show "changes not done" message
        Swal.fire("Cancelled", "Changes were not applied.", "info");
        // Optionally revert the select box to its previous value
        var previousValue = $selectElement.data("previous-value");
        if (previousValue) {
          $selectElement.val(previousValue);
        }
      }
    });

    // Store the current value as the previous value for potential rollback
    $(this).data("previous-value", $(this).val());
  });

  //Change mobile subscription owner request
  //new owner info
  //change-mobile-new-employee
  $(".change-mobile-new-employee").click(function (e) {
    e.preventDefault();
    // Collect data
    const email = $("#field_mtvgp").val();
    $.ajax({
      url: ajaxurl,
      type: "POST",
      data: {
        action: "form_get_data",
        email,
      },
      success: function (response) {
        //console.log(response.data);

        if (response.success) {
          var data = response.data;

          if (
            $.isEmptyObject(data) ||
            Object.values(data).every((value) => value === "")
          ) {
            console.log("Response data is blank.");
            $(".showUpgradeRequest2").show();
          } else {
            $(".showUpgradeRequest2").hide();
          }
          // Fill form fields
          $("#field_9vb8x").val(data.FirstName);
          $("#field_jikfe").val(data.LastName);
        }
      },
      error: function (err) {
        console.log(err);
      },
    });
  });

  $(document).on("change", ".mobile-device select", function () {
    // Get the selected value
    var selectedValue = $(this).val();

    var purchaseDeviceMobileSecetedField = $("#field_drl5c"); // This is the field for Purchase Device Mobile
    var upgradeDeviceMobileSecetedField = $("#field_bf8gx"); // This is the field for Upgrade Device Mobile
    var transferInDeviceMobileSecetedField = $("#field_3q60f"); // This is the field for Transfer In Device Mobile

    if (purchaseDeviceMobileSecetedField.length > 0) {
      // If the field exists, update its value
      purchaseDeviceMobileSecetedField.val(selectedValue);
    } else if (upgradeDeviceMobileSecetedField.length > 0) {
      // If the field exists, update its value
      upgradeDeviceMobileSecetedField.val(selectedValue);
    } else if (transferInDeviceMobileSecetedField.length > 0) {
      // If the field exists, update its value
      transferInDeviceMobileSecetedField.val(selectedValue);
    }

    // Find the *currently visible* bundle-accessories container
    var bundleAccessoriesVissible = $(".bundle-accessories:visible");

    if (bundleAccessoriesVissible.length > 0) {
      // Found a visible container
      var inputValueBundleAccessories = bundleAccessoriesVissible
        .find('input[type="text"]')
        .val();

      var purchaseDeviceBundleAccessoriesField = $("#field_mf688"); // This is the field for Purchase Device Bundle Accessories
      var upgradeDeviceBundleAccessoriesField = $("#field_8bmbt"); // This is the field for Upgrade Device Bundle Accessories
      var transferInDeviceBundleAccessoriesField = $("#field_jdk3j"); // This is the field for Transfer In Device Bundle Accessories

      if (purchaseDeviceBundleAccessoriesField.length > 0) {
        // If the field exists, update its value
        purchaseDeviceBundleAccessoriesField.val(inputValueBundleAccessories);
      } else if (upgradeDeviceBundleAccessoriesField.length > 0) {
        // If the field exists, update its value
        upgradeDeviceBundleAccessoriesField.val(inputValueBundleAccessories);
      } else if (transferInDeviceBundleAccessoriesField.length > 0) {
        // If the field exists, update its value
        transferInDeviceBundleAccessoriesField.val(inputValueBundleAccessories);
      }
    }

    // Find the *currently visible* carrier-rate-plan container
    var carrierRatePlan = $(".carrier-rate-plan:visible");

    if (carrierRatePlan.length > 0) {
      // Found a visible container
      var inputValueRatePlan = carrierRatePlan.find('input[type="text"]').val();

      var purchaseDeviceRatePlanField = $("#field_vbh4a"); // This is the field for Purchase Device Rate Plan
      var upgradeDeviceRatePlanField = $("#field_mx337"); // This is the field for Upgrade Device Rate Plan
      var transferInDeviceRatePlanField = $("#field_l4h44"); // This is the field for Transfer In Device Rate Plan

      if (purchaseDeviceRatePlanField.length > 0) {
        // If the field exists, update its value
        purchaseDeviceRatePlanField.val(inputValueRatePlan);
      } else if (upgradeDeviceRatePlanField.length > 0) {
        // If the field exists, update its value
        upgradeDeviceRatePlanField.val(inputValueRatePlan);
      } else if (transferInDeviceRatePlanField.length > 0) {
        // If the field exists, update its value
        transferInDeviceRatePlanField.val(inputValueRatePlan);
      }
    }
  });
  //form validation new device
  $('form#form_purchase-device-service button[type="submit"]').click(
    function (e) {
      console.log('here');
      // Collect data
      const email = $("#field_tqbxh443342").val();

      $.ajax({
        url: ajaxurl,
        type: "POST",
        data: {
          action: "form_get_data",
          email,
        },
        success: function (response) {
          console.log(response.data, "New mobile subscription validation");
         // e.preventDefault();
          if (response.success) {
            /*var data = response.data;
            //get current data
            var currentFname = $("#field_qh4icy2411543342").val();
            var currentLname = $("#field_ocfup11443342").val();
            //hidden fields current data
            var currentFulfillment = $("#field_cqujy").val();
            var currentReqByName = $("#field_mta3p").val();
            var currentReqByEmailAdd = $("#field_6a5yt").val();
            var currentCoreId = $("#field_dcgcq").val();
            var currentJobLevel = $("#field_5j3bw").val();
            var currentEECompany = $("#field_7n5eu").val();
            var currentManagerName = $("#field_mi9xz").val();
            var currentManagerEmail = $("#field_v3umd").val();
            var currentManagerJobLevel = $("#field_d3woz").val();
            var currentUserEmail = $("#field_6a5yt").val();
            var currentUserName = $("#field_yck2q").val();

            //get api data
            var apiFname = data.FirstName;
            var apiLname = data.LastName;
            // hidden fields api data
            var apiCoreId = data.EmployeeId;
            var apiJobLevel = data.EmployeeSubType;
            var apiEECompany = data.EECompany.split(",");
            var apiManagerName =
              data.ManagerFirstName + " " + data.ManagerLastName;
            var apiManagerEmail = data.ManagerEmailId;
            var apiManagerJobLevel = data.ManagerJobLevel;
            //alert(currentFname+apiFname);

            if (currentFname.toLowerCase() != apiFname.toLowerCase()) {
              //alert(currentFname+apiFname);
              e.preventDefault();
              $(".frm_final_submit").prop("disabled", true);
              alert("User's first name does not match with our record");
            }else{
              //alert(currentFname+apiFname);
            }
            if (currentLname.toLowerCase() != apiLname.toLowerCase()) {
              $(".frm_final_submit").prop("disabled", true);
              alert("User's last name does not match with our record");
            }
           if (currentFulfillment.toLowerCase() != "New mobile subscription") {
              $(".frm_final_submit").prop("disabled", true);
              alert("User's last name does not match with our record");
            }
            if (currentCoreId.toLowerCase() != apiCoreId.toLowerCase()) {
              $(".frm_final_submit").prop("disabled", true);
              alert("User's last name does not match with our record");
            }
            if (currentJobLevel.toLowerCase() != apiJobLevel.toLowerCase()) {
              $(".frm_final_submit").prop("disabled", true);
              alert("User's last name does not match with our record");
            }

            if (
              currentManagerName.toLowerCase() != apiManagerName.toLowerCase()
            ) {
              $(".frm_final_submit").prop("disabled", true);
              alert("User's last name does not match with our record");
            }
            if (
              currentManagerEmail.toLowerCase() != apiManagerEmail.toLowerCase()
            ) {
              $(".frm_final_submit").prop("disabled", true);
              alert("User's last name does not match with our record");
            }
            if (
              currentManagerJobLevel.toLowerCase() !=
              apiManagerJobLevel.toLowerCase()
            ) {
              $(".frm_final_submit").prop("disabled", true);
              alert("User's last name does not match with our record");
            }
            if (apiEECompany.includes(currentEECompany)) {
              console.log(`${currentEECompany} is in the array.`);
            } else {
              $(".frm_final_submit").prop("disabled", true);
              alert("EECompany does not match with our record");
            }

            if (currentReqByName.toLowerCase === currentUserName.toLowerCase) {
              $(".frm_final_submit").prop("disabled", true);
              alert("Request by Name does not match with our record");
            }
            if (
              currentReqByEmailAdd.toLowerCase === currentUserEmail.toLowerCase
            ) {
              $(".frm_final_submit").prop("disabled", true);
              alert("Request by Email does not match with our record");
            }*/
          }
        },
        error: function (err) {
          console.log(err);
        },
      });
    }
  );


  });
