<?php

namespace App\Filament\Clusters\BulkRegistrations\Resources\BulkRegistrations\Pages;

use App\Filament\Clusters\BulkRegistrations\Resources\BulkRegistrations\BulkRegistrationResource;
use Filament\Resources\Pages\CreateRecord;

class CreateBulkRegistration extends CreateRecord
{
    protected static string $resource = BulkRegistrationResource::class;
}
