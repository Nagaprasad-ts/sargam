<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('bulk_participants', function (Blueprint $table) {
            $table->id();
            $table->foreignId('bulk_registration_id')->constrained()->cascadeOnDelete();
            $table->foreignId('event_id')->constrained()->restrictOnDelete();
            $table->string('name');
            $table->string('email')->nullable();
            $table->string('phone')->nullable();
            $table->string('student_id')->nullable();
            $table->timestamps();

            $table->index(['bulk_registration_id', 'event_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('bulk_participants');
    }
};
