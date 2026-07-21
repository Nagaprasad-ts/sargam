<?php

namespace App\Providers;

use Carbon\CarbonImmutable;
use Illuminate\Support\Facades\Date;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\URL;
use Illuminate\Support\ServiceProvider;
use Illuminate\Validation\Rules\Password;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        // Force HTTPS in production (Fix Railway Mixed Content)
        if (app()->isProduction()) {
            URL::forceScheme('https');
        }

        // Pin the URL generator to the configured APP_URL so signed URLs (e.g. the
        // registration success page) are generated and validated against the same
        // root regardless of proxy headers — Herd's local reverse proxy + trustProxies('*')
        // can otherwise make the auto-detected host/scheme differ between requests,
        // which breaks signature validation ("Invalid Signature").
        if (config('app.url')) {
            URL::forceRootUrl(config('app.url'));
        }

        $this->configureDefaults();
    }

    /**
     * Configure default behaviors for production-ready applications.
     */
    protected function configureDefaults(): void
    {
        Date::use(CarbonImmutable::class);

        DB::prohibitDestructiveCommands(
            app()->isProduction(),
        );

        Password::defaults(fn (): ?Password => app()->isProduction()
            ? Password::min(12)
                ->mixedCase()
                ->letters()
                ->numbers()
                ->symbols()
                ->uncompromised()
            : null,
        );
    }
}
