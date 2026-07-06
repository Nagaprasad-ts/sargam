<?php

use App\Http\Controllers\EventController;
use App\Http\Controllers\RegistrationController;
use App\Http\Controllers\PaymentController;
use App\Http\Controllers\ContactController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// Route::get('/', [EventController::class, 'home'])->name('home');
// Route::get('/events', [EventController::class, 'index'])->name('events.index');

Route::get('/', [EventController::class, 'home'])->name('home');
Route::get('/about',    fn() => Inertia::render('About'))->name('about');
Route::get('/events', [EventController::class, 'index'])->name('events.index');
Route::get('/events/{slug}', [EventController::class, 'show'])->name('events.show');
Route::get('/contact', [ContactController::class, 'contact'])->name('contact');
Route::post('/contact', [ContactController::class, 'store'])->name('contact.store');
Route::get('/sponsors', fn() => Inertia::render('Sponsors'))->name('sponsors');
Route::get('/brochure', [EventController::class, 'brochure'])->name('brochure');
Route::get('/brochure/download', [EventController::class, 'downloadBrochure'])->name('brochure.download');
Route::get('/brochure/view', [EventController::class, 'viewBrochure'])->name('brochure.view');

Route::get('/registration/individual/{slug}', [RegistrationController::class, 'individual'])->name('registration.individual');
Route::get('/registration/group/{slug}', [RegistrationController::class, 'group'])->name('registration.group');
Route::get('/registration/success/{id}', [RegistrationController::class, 'success'])->name('registration.success');
Route::post('/registration/verify', [RegistrationController::class, 'verify'])->name('registration.verify');

Route::post('/registration/submit', [RegistrationController::class, 'store'])->name('registration.submit');
// Route::post('/razorpay/webhook', [PaymentController::class, 'webhook'])->name('razorpay.webhook');

// Route::get('/test', [EventController::class, 'test'])->name('test');

// Route::post('/test', function () {
//     return response()->json(['ok' => true]);
// });

Route::view('/mail', 'emails.registration-confirmation',)->name('mail.registration-confirmation');