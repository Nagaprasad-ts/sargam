<?php

namespace App\Filament\Resources\Participants\Pages;

use App\Filament\Resources\Participants\ParticipantResource;
use Illuminate\Support\Facades\Auth;
use pxlrbt\FilamentActivityLog\Pages\ListActivitiesBySubject;

class ListParticipantActivities extends ListActivitiesBySubject
{
    protected static string $resource = ParticipantResource::class;

    public static function getNavigationLabel(): string
    {
        return 'Activity';
    }

    public static function canAccess(array $parameters = []): bool
    {
        return Auth::user()?->hasRole('super_admin') ?? false;
    }
}
