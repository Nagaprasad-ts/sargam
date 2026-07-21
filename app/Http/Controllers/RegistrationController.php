<?php

namespace App\Http\Controllers;

use App\Models\Event;
use App\Models\Registration;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\URL;
use Inertia\Inertia;
use Inertia\Response;
use Razorpay\Api\Api;

class RegistrationController extends Controller
{
    /**
     * Display the individual registration form.
     */
    public function individual(string $slug): Response|RedirectResponse
    {
        $event = Event::query()
            ->where('slug', $slug)
            ->where('is_active', true)
            ->firstOrFail();

        if (! $event->hasCapacity()) {
            return redirect()->route('events.show', $slug)->with('error', 'This event has reached its maximum capacity.');
        }

        if (! $event->isIndividualSupported()) {
            return redirect()->route('events.show', $slug)->with('error', 'Individual registration is not supported for this event.');
        }

        return Inertia::render('Registration/Individual', [
            'event' => $event,
        ]);
    }

    /**
     * Display the group registration form.
     */
    public function group(string $slug): Response|RedirectResponse
    {
        $event = Event::query()
            ->where('slug', $slug)
            ->where('is_active', true)
            ->with('category')
            ->firstOrFail();

        if (! $event->hasCapacity()) {
            return redirect()->route('events.show', $slug)->with('error', 'This event has reached its maximum capacity.');
        }

        if (! $event->isGroupSupported()) {
            return redirect()->route('events.show', $slug)->with('error', 'Group registration is not supported for this event.');
        }

        return Inertia::render('Registration/Group', [
            'event' => $event,
            'category' => $event->category,
        ]);
    }

    /**
     * Store a new registration and create a Razorpay order.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'event_id' => ['required', 'exists:events,id'],
            'registration_type' => ['required', 'in:individual,group'],
            'college_name' => ['nullable', 'required_if:registration_type,individual', 'string', 'max:255'],
            'contact_email' => ['nullable', 'required_if:registration_type,individual', 'regex:/^[^\s@]+@[^\s@]+\.[^\s@]+$/', 'max:255'],
            'contact_phone' => ['nullable', 'required_if:registration_type,individual', 'digits:10'],
            'name' => ['nullable', 'required_if:registration_type,individual', 'string', 'max:255'],
            'student_id' => ['nullable', 'required_if:registration_type,individual', 'string', 'max:255'],
            'participants' => ['nullable', 'required_if:registration_type,group', 'array'],
        ], [
            'contact_email.required_if' => 'Email is required.',
            'contact_email.regex' => 'Invalid email address.',
            'contact_email.max' => 'Email address is too long.',
            'contact_phone.required_if' => 'Phone number is required.',
            'contact_phone.digits' => 'Phone number must be exactly 10 digits.',
        ]);

        $event = Event::findOrFail($validated['event_id']);

        if ($validated['registration_type'] === 'group') {
            $min = $event->min;
            $max = $event->max;

            $request->validate([
                'participants' => ['required', 'array', "min:$min", "max:$max"],
                'participants.*.name' => ['required', 'string', 'max:255'],
                'participants.*.email' => ['required', 'regex:/^[^\s@]+@[^\s@]+\.[^\s@]+$/', 'max:255'],
                'participants.*.phone' => ['required', 'digits:10'],
                'participants.*.student_id' => ['required', 'string', 'max:255'],
                'participants.*.college_name' => ['required', 'string', 'max:255'],
            ], [
                'participants.*.email.required' => 'Email is required.',
                'participants.*.email.regex' => 'Invalid email address.',
                'participants.*.email.max' => 'Email address is too long.',
                'participants.*.phone.required' => 'Phone number is required.',
                'participants.*.phone.digits' => 'Phone number must be exactly 10 digits.',
            ]);

            $validated = array_merge($validated, $request->only('participants'));

            // No separate "team details" step for group/duo registrations — the first
            // participant supplied is treated as the primary contact for the team.
            $primary = $validated['participants'][0];
            $validated['college_name'] = $primary['college_name'];
            $validated['contact_email'] = $primary['email'];
            $validated['contact_phone'] = $primary['phone'];
        }

        if (! $event->hasCapacity()) {
            return response()->json(['error' => 'This event has reached its maximum capacity.'], 422);
        }

        return DB::transaction(function () use ($validated, $event) {
            $totalAmount = $event->price;

            $registration = Registration::create([
                'event_id' => $event->id,
                'registration_type' => $validated['registration_type'],
                'team_name' => null,
                'college_name' => $validated['college_name'],
                'contact_email' => $validated['contact_email'],
                'contact_phone' => $validated['contact_phone'],
                'total_amount' => $totalAmount,
                'payment_status' => 'pending',
            ]);

            if ($validated['registration_type'] === 'individual') {
                $registration->participants()->create([
                    'name' => $validated['name'],
                    'email' => $validated['contact_email'],
                    'phone' => $validated['contact_phone'],
                    'student_id' => $validated['student_id'],
                    'college_name' => $validated['college_name'],
                    'is_primary' => true,
                ]);
            } else {
                foreach ($validated['participants'] as $index => $participant) {
                    $registration->participants()->create([
                        'name' => $participant['name'],
                        'email' => $participant['email'],
                        'phone' => $participant['phone'],
                        'student_id' => $participant['student_id'],
                        'college_name' => $participant['college_name'],
                        'is_primary' => $index === 0,
                    ]);
                }
            }

            try {
                $api = new Api(config('razorpay.key'), config('razorpay.secret'));

                $razorpayOrder = $api->order->create([
                    'receipt' => 'rcpt_'.$registration->id,
                    'amount' => $registration->total_amount * 100, // paise
                    'currency' => 'INR',
                    'notes' => [
                        'registration_id' => $registration->id,
                        'event_name' => $event->name,
                        'event' => 'Initium 2026',
                        'college' => $registration->college_name,
                        'contact_email' => $registration->contact_email,
                    ],
                ]);

                $registration->update(['razorpay_order_id' => $razorpayOrder['id']]);

                return response()->json([
                    'registration_id' => $registration->id,
                    'razorpay_order_id' => $razorpayOrder['id'],
                    'amount' => $registration->total_amount,
                    'razorpay_key' => config('razorpay.key'),
                    'contact_name' => $validated['registration_type'] === 'individual'
                        ? $validated['name']
                        : $validated['participants'][0]['name'],
                    'contact_email' => $validated['contact_email'],
                    'contact_phone' => $validated['contact_phone'],
                    'event_name' => $event->name,
                ]);
            } catch (\Exception $e) {
                if (config('app.debug')) {
                    // Dev-only fallback when Razorpay isn't reachable — mark paid directly since there's no real payment to verify.
                    $registration->update([
                        'payment_id' => 'MOCK-'.$registration->id.'-'.now()->timestamp,
                        'payment_status' => 'paid',
                    ]);

                    return response()->json([
                        'error' => 'Razorpay integration failed: '.$e->getMessage(),
                        'registration_id' => $registration->id,
                        'mock_payment' => true,
                        'debug_error' => $e->getMessage(),
                        'redirect_url' => URL::temporarySignedRoute('registration.success', now()->addMinute(), ['id' => $registration->id]),
                    ], 200);
                }
                throw $e;
            }
        });
    }

    /**
     * Verify Razorpay payment signature from the frontend callback.
     * Email is handled by the webhook — this only updates razorpay_payment_id and confirms status.
     */
    public function verify(Request $request)
    {
        $validated = $request->validate([
            'razorpay_order_id' => ['required', 'string'],
            'razorpay_payment_id' => ['required', 'string'],
            'razorpay_signature' => ['required', 'string'],
            'registration_id' => ['required', 'exists:registrations,id'],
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

        $registration = Registration::findOrFail($validated['registration_id']);

        // Store the payment ID — webhook may have already set status to 'paid'
        // If webhook hasn't fired yet, set it here as a fallback
        $registration->update([
            'payment_id' => $validated['razorpay_payment_id'],
            'payment_status' => 'paid',
        ]);

        return response()->json([
            'message' => 'Payment verified successfully.',
            'registration_id' => $registration->id,
            'redirect_url' => URL::temporarySignedRoute('registration.success', now()->addMinute(), ['id' => $registration->id]),
        ]);
    }

    /**
     * Display the registration success page.
     * Only reachable via a signed URL (see the 'signed' route middleware) so the
     * sequential {id} alone can't be guessed/enumerated to view someone else's registration.
     */
    public function success(int $id): Response|RedirectResponse
    {
        $registration = Registration::with('event')->findOrFail($id);

        if ($registration->payment_status !== 'paid') {
            return redirect()->route('home');
        }

        return Inertia::render('Registration/Success', [
            'registration' => [
                'display_id' => $registration->display_id,
                'registration_type' => $registration->registration_type,
                'team_name' => $registration->team_name,
                'total_amount' => $registration->total_amount,
                'payment_status' => $registration->payment_status,
                'event' => ['name' => $registration->event->name],
            ],
        ]);
    }
}
