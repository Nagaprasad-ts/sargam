<?php

namespace App\Filament\Resources\BulkRegistrations\Pages;

use App\Filament\Resources\BulkRegistrations\BulkRegistrationResource;
use Filament\Resources\Pages\ListRecords;

class ListBulkRegistrations extends ListRecords
{
    protected static string $resource = BulkRegistrationResource::class;

    protected function getHeaderActions(): array
    {
        return [
            //
        ];
    }
}
