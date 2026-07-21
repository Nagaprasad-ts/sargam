<?php

namespace App\Http\Controllers;

use App\Models\BulkRegistration;
use App\Models\Registration;
use App\Services\ConfirmationMailer;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Razorpay\Api\Api;
use Razorpay\Api\Errors\SignatureVerificationError;

class PaymentController extends Controller
{
    /**
     * Handle the Razorpay webhook.
     * This is the single source of truth for payment status and confirmation
     * emails for all registration types (individual, group, bulk) — the frontend
     * verify() endpoints only update payment status as a UX fallback and never send mail.
     */
    public function webhook(Request $request)
    {
        Log::info('Webhook HIT');

        $payload = $request->getContent();
        $signature = $request->header('X-Razorpay-Signature');
        $webhookSecret = config('razorpay.webhook_secret');

        if (! $signature) {
            Log::warning('Razorpay Webhook: Missing signature');

            return response()->json(['error' => 'Missing signature'], 400);
        }

        if (! $webhookSecret) {
            Log::error('Razorpay Webhook: Missing webhook secret in config');

            return response()->json(['error' => 'Server misconfigured'], 500);
        }

        try {
            $api = new Api(config('razorpay.key'), config('razorpay.secret'));

            $api->utility->verifyWebhookSignature(
                $payload,
                $signature,
                $webhookSecret
            );
        } catch (SignatureVerificationError $e) {
            Log::error('Razorpay Signature Verification Failed: '.$e->getMessage());

            return response()->json(['error' => 'Invalid signature'], 400);
        } catch (\Exception $e) {
            Log::error('Unexpected Webhook Error: '.$e->getMessage());

            return response()->json(['error' => 'Server error'], 500);
        }

        $data = json_decode($payload, true);

        if (! $data) {
            Log::error('Invalid JSON payload');

            return response()->json(['error' => 'Invalid payload'], 400);
        }

        if (($data['event'] ?? null) !== 'payment.captured') {
            Log::info('Webhook ignored — event was: '.($data['event'] ?? 'null'));

            return response()->json(['status' => 'ignored']);
        }

        $payment = $data['payload']['payment']['entity'] ?? null;

        if (! $payment) {
            Log::warning('Payment entity missing in payload');

            return response()->json(['status' => 'ignored']);
        }

        $orderId = $payment['order_id'] ?? null;
        $paymentId = $payment['id'] ?? null;

        if (! $orderId) {
            Log::warning('Order ID missing in payment payload');

            return response()->json(['status' => 'ignored']);
        }

        $registration = Registration::with(['event', 'participants'])
            ->where('razorpay_order_id', $orderId)
            ->first();

        if ($registration) {
            $wasUnpaid = $registration->payment_status !== 'paid';

            if ($wasUnpaid) {
                $registration->update([
                    'payment_id' => $paymentId,
                    'payment_status' => 'paid',
                ]);

                ConfirmationMailer::sendForRegistration($registration);

                Log::info("Registration {$registration->id} marked as PAID");
            } else {
                Log::info("Duplicate webhook ignored for Registration {$registration->id}");
            }

            return response()->json(['status' => 'success']);
        }

        $bulkRegistration = BulkRegistration::where('razorpay_order_id', $orderId)->first();

        if ($bulkRegistration) {
            $wasUnpaid = $bulkRegistration->payment_status !== 'paid';

            if ($wasUnpaid) {
                $bulkRegistration->update([
                    'payment_id' => $paymentId,
                    'payment_status' => 'paid',
                ]);

                ConfirmationMailer::sendForBulkRegistration($bulkRegistration);

                Log::info("BulkRegistration {$bulkRegistration->id} marked as PAID");
            } else {
                Log::info("Duplicate webhook ignored for BulkRegistration {$bulkRegistration->id}");
            }

            return response()->json(['status' => 'success']);
        }

        Log::warning("No Registration or BulkRegistration found for Order ID: {$orderId}");

        return response()->json(['status' => 'ignored']);
    }
}
