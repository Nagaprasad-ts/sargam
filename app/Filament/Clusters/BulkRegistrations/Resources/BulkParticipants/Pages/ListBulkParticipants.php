<?php

namespace App\Filament\Clusters\BulkRegistrations\Resources\BulkParticipants\Pages;

use App\Filament\Clusters\BulkRegistrations\Resources\BulkParticipants\BulkParticipantResource;
use Filament\Resources\Pages\ListRecords;

class ListBulkParticipants extends ListRecords
{
    protected static string $resource = BulkParticipantResource::class;

    protected function getHeaderActions(): array
    {
        return [
            //
        ];
    }
}
