<?php

namespace App\Mail;

use App\Models\BulkRegistration;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class BulkRegistrationConfirmationMail extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(public BulkRegistration $bulkRegistration) {}

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: 'Bulk Registration Confirmed — Initium 2026',
        );
    }

    public function content(): Content
    {
        return new Content(
            view: 'emails.bulk-registration-confirmation',
        );
    }
}
