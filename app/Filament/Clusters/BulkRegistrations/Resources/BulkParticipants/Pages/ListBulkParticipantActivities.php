<?php

namespace App\Filament\Clusters\BulkRegistrations\Resources\BulkParticipants\Pages;

use App\Filament\Clusters\BulkRegistrations\Resources\BulkParticipants\BulkParticipantResource;
use Illuminate\Support\Facades\Auth;
use pxlrbt\FilamentActivityLog\Pages\ListActivitiesBySubject;

class ListBulkParticipantActivities extends ListActivitiesBySubject
{
    protected static string $resource = BulkParticipantResource::class;

    public static function getNavigationLabel(): string
    {
        return 'Activity';
    }

    public static function canAccess(array $parameters = []): bool
    {
        return Auth::user()?->hasRole('super_admin') ?? false;
    }
}
