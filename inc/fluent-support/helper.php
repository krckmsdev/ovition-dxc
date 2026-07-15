<?php
use FluentSupport\App\Models\Ticket;
use FluentSupport\App\Models\Tag;
use Carbon\Carbon;
use FluentSupport\App\Models\Customer;
use FluentSupport\App\Services\Helper;
use WP_User;

function get_filtered_fluent_tickets($filters = [], $start, $length)
{
    global $wpdb;
    $query = Ticket::with(['customer', 'tags']);

    // Filter by Status
    if (!empty($filters['status'])) {
        $query->where('status', $filters['status']);
    }

    // Search by Keyword (in subject/title or content)
    if (!empty($filters['keyword'])) {
        $keyword = $filters['keyword'];
        $query->where(function ($q) use ($keyword) {
            $q->where('title', 'LIKE', "%{$keyword}%")
                ->orWhere('content', 'LIKE', "%{$keyword}%")
                ->orWhere('id', 'LIKE', "%{$keyword}%")
                ->orWhereHas('customer', function ($qc) use ($keyword) {
                    $qc->where('email', 'LIKE', "%{$keyword}%")
                        ->orWhere('first_name', 'LIKE', "%{$keyword}%");
                });
        });
    }
    // Filter by tag titles
    if (!empty($filters['tags'])) {
        $tagTitles = is_array($filters['tags']) ? $filters['tags'] : [$filters['tags']];
        $tagIds = Tag::whereIn('title', $tagTitles)->pluck('id')->toArray();

        if (!empty($tagIds)) {
            $query->whereHas('tags', function ($q) use ($tagIds) {
                $q->whereIn('fs_taggables.id', $tagIds);
            });
        }
    }
    //$customer = Customer::where('user_id', get_current_user_id())->first();
    $current_user_ = wp_get_current_user();
    $user_email = $current_user_->user_email;
    $customer = Customer::where('email', $user_email)->first();
    /* echo '<pre>';
     echo $customer->id;
     //print_r(wp_get_current_user());
     print_r($customer);
     echo '</pre>';*/

    if (!empty($filters['staff'])) {
        $staff = $filters['staff'];
        if ($staff == 'employee') {
            $query->where('customer_id', '!=', $customer->id);
        } else {
            $query->where('customer_id', $customer->id);
        }

    } else {
        $query->where('customer_id', $customer->id);
    }

    // Return result (limit as needed)
    //$tickets = $query->reorder('id', 'desc')->get();
    $offset = isset($filters['tickets_offset']) ? intval($filters['tickets_offset']) : 0;
    $limit = isset($filters['tickets_per_page']) ? intval($filters['tickets_per_page']) : 10;
    $tickets = $query->reorder('id', 'desc')
        ->skip($start)
        ->take($length)
        ->get();
    /*foreach ($tickets as $ticket) {
        $meta_rows = $wpdb->get_results(
            $wpdb->prepare(
                "SELECT `key`, `value` FROM `wp_fs_meta` WHERE `object_id` = %d",
                $ticket->id
            )
        );

        $ticket->meta = $meta_rows;
        // foreach ($meta_rows as $key=>$meta) {
        //     $ticket->meta[$key] = '##';
        // }
    }*/
    return $tickets;
}

add_action('wp_ajax_fluent_support_my_requests', 'load_my_requests');
//add_action('wp_ajax_nopriv_fluent_support_my_requests', 'load_my_requests');
function load_my_requests()
{
    $user = wp_get_current_user();
    //echo $user->user_email;
    $tickets_args = [];
    if ($_POST['status'] != '') {
        $tickets_args['status'] = $_POST['status'];
    }
    if ($_POST['keyword'] != '') {
        $tickets_args['keyword'] = $_POST['keyword'];
    }
    if ($_POST['tags'] != '') {
        $tickets_args['tags'] = $_POST['tags'];
    }
    if ($_POST['staff'] != '') {
        $tickets_args['staff'] = $_POST['staff'];
    }
    // DataTables pagination params
    $start = isset($_POST['start']) ? intval($_POST['start']) : 0;
    $length = isset($_POST['length']) ? intval($_POST['length']) : 10;
    $draw = isset($_POST['draw']) ? intval($_POST['draw']) : 1;


    $totalTickets = get_filtered_fluent_tickets($tickets_args, 0, PHP_INT_MAX)->count();
    $tickets = get_filtered_fluent_tickets($tickets_args, $start, $length);


    $response = [];
    foreach ($tickets as $ticket) {

        $action = "";

        $approver_name = Helper::getTicketMeta($ticket->id, 'cf_approver_name');
        $approver_email = Helper::getTicketMeta($ticket->id, 'cf_approver_email');

        //echo $approver_email;


        //die();

        if ($ticket->status == 'waitingforapproval') {
            if (array_intersect(['client_admin'], (array) $user->roles) || ($approver_email === $user->user_email)) {
                $action = '<select name="change_status" data-id="' . $ticket->id . '" class="change_status"><option value="">Please Select</option><option value="approved">Approve</option><option value="rejected">Reject</option></select>';

                $approve_status = Helper::getTicketMeta($ticket->id, 'approve_status');

                //$action .= '@@'.$approve_status.$ticket->id;

                if ($approve_status == 'approved') {
                    $action = 'Approved';
                } elseif ($approve_status == 'rejected') {
                    $action = 'Rejected';
                }
            }

        }

        if (!array_intersect(['client_admin'], (array) $user->roles)) {
            $action = "";
        }

        $response[] = [
            $ticket->id,
            '<a class="service_type" href="/my-requests/view-ticket/' . $ticket->id . '">' . $ticket->title . '<span>' . $ticket->customer->email . '</span></a>',
            '<span class="service_status">' . $ticket->status . '<span>',
            $ticket->created_at->diffForHumans(),
            $approver_name ? $approver_name : 'N/A',
            $approver_email ? $approver_email : 'N/A',
            $action
        ];


    }
    // Return JSON response


    echo json_encode([
        'draw' => $draw,
        'recordsTotal' => $totalTickets,
        'recordsFiltered' => $totalTickets,
        'data' => $response
    ]);
    die;
}
/*
 *Ticket Vew Page
 */
add_action('init', function () {
    add_rewrite_rule('^my-requests/view-ticket/([0-9]+)/?', 'index.php?view_ticket_id=$matches[1]', 'top');
});

add_filter('query_vars', function ($vars) {
    $vars[] = 'view_ticket_id';
    return $vars;
});

add_action('template_redirect', function () {
    $ticket_id = get_query_var('view_ticket_id');
    if ($ticket_id) {
        include get_stylesheet_directory() . '/inc/fluent-support/ticket-view.php';
        exit;
    }
});
function get_ticket_id()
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
    return $ticket_ID;
}
?>