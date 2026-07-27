<?php

namespace App\Filament\Clusters\BulkRegistrations\Resources\BulkRegistrations\Pages;

use App\Filament\Clusters\BulkRegistrations\Resources\BulkRegistrations\BulkRegistrationResource;
use Illuminate\Support\Facades\Auth;
use pxlrbt\FilamentActivityLog\Pages\ListActivitiesBySubject;

class ListBulkRegistrationActivities extends ListActivitiesBySubject
{
    protected static string $resource = BulkRegistrationResource::class;

    public static function getNavigationLabel(): string
    {
        return 'Activity';
    }

    public static function canAccess(array $parameters = []): bool
    {
        return Auth::user()?->hasRole('super_admin') ?? false;
    }
}
