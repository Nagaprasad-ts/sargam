<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('bulk_registrations', function (Blueprint $table) {
            $table->id();
            $table->string('display_id')->unique();
            $table->string('college_name');
            $table->string('contact_person_name');
            $table->string('contact_email');
            $table->string('contact_phone');
            $table->decimal('amount', 10, 2);
            $table->string('payment_id')->nullable();
            $table->string('razorpay_order_id')->nullable();
            $table->string('payment_status')->default('pending'); // pending | paid | failed
            $table->boolean('email_resend_pending')->default(false);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('bulk_registrations');
    }
};
