<?php

use App\Http\Controllers\BulkRegistrationController;
use App\Http\Controllers\ContactController;
use App\Http\Controllers\EventController;
use App\Http\Controllers\PaymentController;
use App\Http\Controllers\RegistrationController;
use App\Models\BulkRegistration;
use App\Models\Registration;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// Route::get('/', [EventController::class, 'home'])->name('home');
// Route::get('/events', [EventController::class, 'index'])->name('events.index');

Route::get('/', [EventController::class, 'home'])->name('home');
Route::get('/about', fn () => Inertia::render('About'))->name('about');
Route::get('/events', [EventController::class, 'index'])->name('events.index');
Route::get('/events/{slug}', [EventController::class, 'show'])->name('events.show');
Route::get('/contact', [ContactController::class, 'contact'])->name('contact');
Route::post('/contact', [ContactController::class, 'store'])->name('contact.store');
Route::get('/sponsors', fn () => Inertia::render('Sponsors'))->name('sponsors');
Route::get('/brochure', [EventController::class, 'brochure'])->name('brochure');
Route::get('/brochure/download', [EventController::class, 'downloadBrochure'])->name('brochure.download');
Route::get('/brochure/view', [EventController::class, 'viewBrochure'])->name('brochure.view');

Route::get('/registration/individual/{slug}', [RegistrationController::class, 'individual'])->name('registration.individual');
Route::get('/registration/group/{slug}', [RegistrationController::class, 'group'])->name('registration.group');
Route::get('/registration/success/{id}', [RegistrationController::class, 'success'])->name('registration.success')->middleware('signed');
Route::post('/registration/verify', [RegistrationController::class, 'verify'])->name('registration.verify');

Route::post('/registration/submit', [RegistrationController::class, 'store'])->name('registration.submit');

Route::get('/registration/bulk', [BulkRegistrationController::class, 'create'])->name('registration.bulk');
Route::post('/registration/bulk/submit', [BulkRegistrationController::class, 'store'])->name('registration.bulk.submit');
Route::post('/registration/bulk/verify', [BulkRegistrationController::class, 'verify'])->name('registration.bulk.verify');
Route::get('/registration/bulk/success/{id}', [BulkRegistrationController::class, 'success'])->name('registration.bulk.success')->middleware('signed');
Route::post('/razorpay/webhook', [PaymentController::class, 'webhook'])->name('razorpay.webhook');

// Route::get('/test', [EventController::class, 'test'])->name('test');

// Route::post('/test', function () {
//     return response()->json(['ok' => true]);
// });

// TEMP — email template design preview, remove once design is approved.
// Local-only: exposes registrant PII (name/email/phone) by a guessable sequential ID, must never run outside local dev.
if (app()->environment('local')) {
    Route::get('/preview/mail/registration/{registration}', function (Registration $registration) {
        return view('emails.registration-confirmation', [
            'registration' => $registration->load(['event.category', 'participants']),
        ]);
    });
    Route::get('/preview/mail/bulk/{bulkRegistration}', function (BulkRegistration $bulkRegistration) {
        return view('emails.bulk-registration-confirmation', ['bulkRegistration' => $bulkRegistration]);
    });
    Route::get('/preview/mail/custom', function () {
        return view('emails.custom-message', [
            'mailSubject' => 'Sample Announcement',
            'bodyHtml' => '<p>This is a <strong>sample</strong> announcement body, written with the rich-text editor in the "Mail to All" action.</p><p>It supports multiple paragraphs, <a href="#" style="color:#FFD700;">links</a>, and basic formatting.</p>',
        ]);
    });
}
