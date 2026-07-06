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
        // events.category_id: cascade → restrict
        Schema::table('events', function (Blueprint $table) {
            $table->dropForeign(['category_id']);
            $table->foreign('category_id')->references('id')->on('categories')->restrictOnDelete();
        });

        // registrations.event_id: cascade → restrict
        Schema::table('registrations', function (Blueprint $table) {
            $table->dropForeign(['event_id']);
            $table->foreign('event_id')->references('id')->on('events')->restrictOnDelete();
        });

        // participants.registration_id: cascade → restrict
        Schema::table('participants', function (Blueprint $table) {
            $table->dropForeign(['registration_id']);
            $table->foreign('registration_id')->references('id')->on('registrations')->restrictOnDelete();
        });
    }

    public function down(): void
    {
        Schema::table('events', function (Blueprint $table) {
            $table->dropForeign(['category_id']);
            $table->foreign('category_id')->references('id')->on('categories')->cascadeOnDelete();
        });

        Schema::table('registrations', function (Blueprint $table) {
            $table->dropForeign(['event_id']);
            $table->foreign('event_id')->references('id')->on('events')->cascadeOnDelete();
        });

        Schema::table('participants', function (Blueprint $table) {
            $table->dropForeign(['registration_id']);
            $table->foreign('registration_id')->references('id')->on('registrations')->cascadeOnDelete();
        });
    }
};
