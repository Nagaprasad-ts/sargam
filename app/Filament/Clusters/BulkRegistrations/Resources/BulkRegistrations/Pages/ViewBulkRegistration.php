<?php

namespace App\Filament\Clusters\BulkRegistrations\Resources\BulkRegistrations\Pages;

use App\Filament\Clusters\BulkRegistrations\Resources\BulkRegistrations\BulkRegistrationResource;
use App\Services\ConfirmationMailer;
use Filament\Actions\Action;
use Filament\Actions\EditAction;
use Filament\Notifications\Notification;
use Filament\Resources\Pages\ViewRecord;

class ViewBulkRegistration extends ViewRecord
{
    protected static string $resource = BulkRegistrationResource::class;

    protected function getHeaderActions(): array
    {
        return [
            Action::make('resend')
                ->label('Resend Confirmation Email')
                ->icon('heroicon-o-envelope')
                ->color('warning')
                ->visible(fn () => (bool) $this->record->email_resend_pending)
                ->requiresConfirmation()
                ->action(function () {
                    if (ConfirmationMailer::sendForBulkRegistration($this->record)) {
                        $this->record->update(['email_resend_pending' => false]);

                        Notification::make()
                            ->title('Confirmation email resent to '.$this->record->contact_email)
                            ->success()
                            ->send();
                    } else {
                        Notification::make()
                            ->title('Could not resend — bulk registration is not marked as paid.')
                            ->danger()
                            ->send();
                    }
                }),
            EditAction::make(),
        ];
    }
}
