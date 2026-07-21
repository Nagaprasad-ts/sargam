<?php

namespace App\Services;

use App\Mail\BulkRegistrationConfirmationMail;
use App\Mail\RegistrationConfirmationMail;
use App\Models\BulkRegistration;
use App\Models\Registration;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

class ConfirmationMailer
{
    /**
     * Send the individual/group registration confirmation email.
     * Only sends if the registration is paid, per the DB's current state.
     */
    public static function sendForRegistration(Registration $registration): bool
    {
        $registration = $registration->fresh(['event', 'participants']);

        if (! $registration || $registration->payment_status !== 'paid') {
            return false;
        }

        try {
            Mail::to($registration->contact_email)->send(new RegistrationConfirmationMail($registration));
            Log::info("Confirmation email sent for Registration {$registration->id}");

            return true;
        } catch (\Exception $e) {
            Log::error("Confirmation email failed for Registration {$registration->id}: {$e->getMessage()}");

            return false;
        }
    }

    /**
     * Send the bulk registration confirmation email.
     * Only sends if the bulk registration is paid, per the DB's current state.
     */
    public static function sendForBulkRegistration(BulkRegistration $bulkRegistration): bool
    {
        $bulkRegistration = $bulkRegistration->fresh();

        if (! $bulkRegistration || $bulkRegistration->payment_status !== 'paid') {
            return false;
        }

        try {
            Mail::to($bulkRegistration->contact_email)->send(new BulkRegistrationConfirmationMail($bulkRegistration));
            Log::info("Confirmation email sent for BulkRegistration {$bulkRegistration->id}");

            return true;
        } catch (\Exception $e) {
            Log::error("Confirmation email failed for BulkRegistration {$bulkRegistration->id}: {$e->getMessage()}");

            return false;
        }
    }
}
