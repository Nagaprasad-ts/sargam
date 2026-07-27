<?php

namespace App\Filament\Clusters\BulkRegistrations\Resources\BulkRegistrations\Pages;

use App\Filament\Clusters\BulkRegistrations\Resources\BulkRegistrations\BulkRegistrationResource;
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
