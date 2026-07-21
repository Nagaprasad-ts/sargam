<?php

namespace App\Http\Controllers;

use App\Models\BulkRegistration;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\URL;
use Inertia\Inertia;
use Inertia\Response;
use Razorpay\Api\Api;

class BulkRegistrationController extends Controller
{
    /**
     * Display the bulk registration form.
     */
    public function create(): Response
    {
        return Inertia::render('Registration/Bulk', [
            'amount' => config('razorpay.bulk_registration_fee'),
        ]);
    }

    /**
     * Store a new bulk registration and create a Razorpay order for the fixed fee.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'college_name' => ['required', 'string', 'max:255'],
            'contact_person_name' => ['required', 'string', 'max:255'],
            'contact_email' => ['required', 'regex:/^[^\s@]+@[^\s@]+\.[^\s@]+$/', 'max:255'],
            'contact_phone' => ['required', 'digits:10'],
        ], [
            'contact_email.regex' => 'Invalid email address.',
            'contact_phone.digits' => 'Phone number must be exactly 10 digits.',
        ]);

        $amount = (float) config('razorpay.bulk_registration_fee');

        $bulkRegistration = BulkRegistration::create([
            'college_name' => $validated['college_name'],
            'contact_person_name' => $validated['contact_person_name'],
            'contact_email' => $validated['contact_email'],
            'contact_phone' => $validated['contact_phone'],
            'amount' => $amount,
            'payment_status' => 'pending',
        ]);

        try {
            $api = new Api(config('razorpay.key'), config('razorpay.secret'));

            $razorpayOrder = $api->order->create([
                'receipt' => 'bulk_rcpt_'.$bulkRegistration->id,
                'amount' => $amount * 100, // paise
                'currency' => 'INR',
                'notes' => [
                    'bulk_registration_id' => $bulkRegistration->id,
                    'event' => 'Initium 2026',
                    'college' => $bulkRegistration->college_name,
                    'contact_email' => $bulkRegistration->contact_email,
                ],
            ]);

            $bulkRegistration->update(['razorpay_order_id' => $razorpayOrder['id']]);

            return response()->json([
                'bulk_registration_id' => $bulkRegistration->id,
                'razorpay_order_id' => $razorpayOrder['id'],
                'amount' => $bulkRegistration->amount,
                'razorpay_key' => config('razorpay.key'),
                'contact_name' => $validated['contact_person_name'],
                'contact_email' => $validated['contact_email'],
                'contact_phone' => $validated['contact_phone'],
            ]);
        } catch (\Exception $e) {
            if (config('app.debug')) {
                // Dev-only fallback when Razorpay isn't reachable — mark paid directly since there's no real payment to verify.
                $bulkRegistration->update([
                    'payment_id' => 'MOCK-'.$bulkRegistration->id.'-'.now()->timestamp,
                    'payment_status' => 'paid',
                ]);

                return response()->json([
                    'error' => 'Razorpay integration failed: '.$e->getMessage(),
                    'bulk_registration_id' => $bulkRegistration->id,
                    'mock_payment' => true,
                    'debug_error' => $e->getMessage(),
                    'redirect_url' => URL::temporarySignedRoute('registration.bulk.success', now()->addMinute(), ['id' => $bulkRegistration->id]),
                ], 200);
            }
            throw $e;
        }
    }

    /**
     * Verify Razorpay payment signature from the frontend callback.
     */
    public function verify(Request $request)
    {
        $validated = $request->validate([
            'razorpay_order_id' => ['required', 'string'],
            'razorpay_payment_id' => ['required', 'string'],
            'razorpay_signature' => ['required', 'string'],
            'bulk_registration_id' => ['required', 'exists:bulk_registrations,id'],
        ]);

        $api = new Api(config('razorpay.key'), config('razorpay.secret'));

        try {
            $api->utility->verifyPaymentSignature([
                'razorpay_order_id' => $validated['razorpay_order_id'],
                'razorpay_payment_id' => $validated['razorpay_payment_id'],
                'razorpay_signature' => $validated['razorpay_signature'],
            ]);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Payment verification failed.'], 422);
        }

        $bulkRegistration = BulkRegistration::findOrFail($validated['bulk_registration_id']);

        $bulkRegistration->update([
            'payment_id' => $validated['razorpay_payment_id'],
            'payment_status' => 'paid',
        ]);

        return response()->json([
            'message' => 'Payment verified successfully.',
            'bulk_registration_id' => $bulkRegistration->id,
            'redirect_url' => URL::temporarySignedRoute('registration.bulk.success', now()->addMinute(), ['id' => $bulkRegistration->id]),
        ]);
    }

    /**
     * Display the bulk registration success page.
     * Only reachable via a signed URL (see the 'signed' route middleware) so the
     * sequential {id} alone can't be guessed/enumerated to view another college's booking.
     */
    public function success(int $id): Response|RedirectResponse
    {
        $bulkRegistration = BulkRegistration::findOrFail($id);

        if ($bulkRegistration->payment_status !== 'paid') {
            return redirect()->route('home');
        }

        return Inertia::render('Registration/BulkSuccess', [
            'bulkRegistration' => [
                'display_id' => $bulkRegistration->display_id,
                'college_name' => $bulkRegistration->college_name,
                'contact_person_name' => $bulkRegistration->contact_person_name,
                'amount' => $bulkRegistration->amount,
                'payment_status' => $bulkRegistration->payment_status,
            ],
        ]);
    }
}
