<?php

return [
    'key' => env('RAZORPAY_KEY'),
    'secret' => env('RAZORPAY_SECRET'),
    'webhook_secret' => env('RAZORPAY_WEBHOOK_SECRET'),
    'bulk_registration_fee' => env('BULK_REGISTRATION_FEE', 5000),
];
