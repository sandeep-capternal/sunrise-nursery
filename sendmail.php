<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $to = "nikijadhv447@gmail.com, ritesh@capternal.com";
    $subject = "New Enrolment Form Submission";

    $message = "Child's Name: " . $_POST['child_name'] . "\n";
    $message .= "DOB: " . $_POST['dob'] . "\n";
    $message .= "Gender: " . $_POST['gender'] . "\n";
    $message .= "Parent Name: " . $_POST['parent_name'] . "\n";
    $message .= "Relationship: " . $_POST['relationship'] . "\n";
    $message .= "Contact: " . $_POST['contact'] . "\n";
    $message .= "Email: " . $_POST['email'] . "\n";
    $message .= "Address: " . $_POST['address'] . "\n";
    $message .= "Program: " . $_POST['program'] . "\n";
    $message .= "Start Date: " . $_POST['start_date'] . "\n";

    $headers = "From: New Enquiry enquiry@sunrisenursery.org.in";

    if (mail($to, $subject, $message, $headers)) {
        echo "Success";
    } else {
        http_response_code(500);
        echo "Failed to send email.";
    }
}
?>