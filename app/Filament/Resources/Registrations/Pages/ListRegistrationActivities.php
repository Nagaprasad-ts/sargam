<?php

namespace App\Filament\Resources\Registrations\Pages;

use App\Filament\Resources\Registrations\RegistrationResource;
use Illuminate\Support\Facades\Auth;
use pxlrbt\FilamentActivityLog\Pages\ListActivitiesBySubject;

class ListRegistrationActivities extends ListActivitiesBySubject
{
    protected static string $resource = RegistrationResource::class;

    public static function getNavigationLabel(): string
    {
        return 'Activity';
    }

    public static function canAccess(array $parameters = []): bool
    {
        return Auth::user()?->hasRole('super_admin') ?? false;
    }
}
