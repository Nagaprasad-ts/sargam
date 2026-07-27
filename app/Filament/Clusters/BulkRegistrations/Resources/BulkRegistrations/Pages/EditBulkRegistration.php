<?php

namespace App\Filament\Clusters\BulkRegistrations\Resources\BulkRegistrations\Pages;

use App\Filament\Clusters\BulkRegistrations\Resources\BulkRegistrations\BulkRegistrationResource;
use Filament\Actions\DeleteAction;
use Filament\Actions\ViewAction;
use Filament\Resources\Pages\EditRecord;

class EditBulkRegistration extends EditRecord
{
    protected static string $resource = BulkRegistrationResource::class;

    protected function getHeaderActions(): array
    {
        return [
            ViewAction::make(),
            DeleteAction::make(),
        ];
    }

    protected function afterSave(): void
    {
        if ($this->record->wasChanged('contact_email')) {
            $this->record->update(['email_resend_pending' => true]);
        }
    }
}
