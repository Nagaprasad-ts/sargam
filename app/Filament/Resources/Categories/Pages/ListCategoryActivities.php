<?php

namespace App\Filament\Resources\Categories\Pages;

use App\Filament\Resources\Categories\CategoryResource;
use Illuminate\Support\Facades\Auth;
use pxlrbt\FilamentActivityLog\Pages\ListActivitiesBySubject;

class ListCategoryActivities extends ListActivitiesBySubject
{
    protected static string $resource = CategoryResource::class;

    public static function getNavigationLabel(): string
    {
        return 'Activity';
    }

    public static function canAccess(array $parameters = []): bool
    {
        return Auth::user()?->hasRole('super_admin') ?? false;
    }
}
