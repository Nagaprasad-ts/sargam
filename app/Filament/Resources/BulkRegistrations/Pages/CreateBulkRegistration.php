<?php

namespace App\Filament\Resources\BulkRegistrations\Pages;

use App\Filament\Resources\BulkRegistrations\BulkRegistrationResource;
use Filament\Resources\Pages\CreateRecord;

class CreateBulkRegistration extends CreateRecord
{
    protected static string $resource = BulkRegistrationResource::class;
}
