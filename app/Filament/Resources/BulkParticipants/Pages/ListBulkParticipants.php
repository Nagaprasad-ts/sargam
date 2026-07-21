<?php

namespace App\Filament\Resources\BulkParticipants\Pages;

use App\Filament\Resources\BulkParticipants\BulkParticipantResource;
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
