<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('registrations', function (Blueprint $table) {
            $table->id();
            $table->string('display_id')->unique();
            $table->foreignId('event_id')->constrained()->restrictOnDelete();
            $table->string('registration_type'); // individual | group
            $table->string('team_name')->nullable();
            $table->string('college_name');
            $table->string('contact_email');
            $table->string('contact_phone');
            $table->decimal('total_amount', 10, 2);
            $table->string('payment_id')->nullable();
            $table->string('payment_status')->default('pending'); // pending | paid | failed
            $table->string('razorpay_order_id')->nullable()->unique();
            $table->boolean('email_resend_pending')->default(false);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('registrations');
    }
};
