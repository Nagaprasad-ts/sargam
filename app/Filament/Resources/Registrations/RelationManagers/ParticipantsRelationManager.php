<?php

namespace App\Filament\Resources\Registrations\RelationManagers;

use App\Services\ConfirmationMailer;
use Filament\Actions\Action;
use Filament\Actions\AssociateAction;
use Filament\Actions\BulkActionGroup;
use Filament\Actions\CreateAction;
use Filament\Actions\DeleteAction;
use Filament\Actions\DeleteBulkAction;
use Filament\Actions\DissociateAction;
use Filament\Actions\DissociateBulkAction;
use Filament\Actions\EditAction;
use Filament\Forms\Components\TextInput;
use Filament\Notifications\Notification;
use Filament\Resources\RelationManagers\RelationManager;
use Filament\Schemas\Schema;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Table;

class ParticipantsRelationManager extends RelationManager
{
    protected static string $relationship = 'participants';

    public function isReadOnly(): bool
    {
        return false;
    }

    public function form(Schema $schema): Schema
    {
        return $schema
            ->components([
                TextInput::make('name')
                    ->required()
                    ->maxLength(255),
                TextInput::make('email')
                    ->email()
                    ->nullable()
                    ->maxLength(255),
                TextInput::make('phone')
                    ->tel()
                    ->nullable()
                    ->maxLength(20),
                TextInput::make('student_id')
                    ->label('Student ID / USN')
                    ->nullable()
                    ->maxLength(255),
            ]);
    }

    public function table(Table $table): Table
    {
        return $table
            ->recordTitleAttribute('name')
            ->columns([
                TextColumn::make('name')
                    ->searchable()
                    ->sortable(),
                TextColumn::make('email')
                    ->searchable(),
                TextColumn::make('phone'),
                TextColumn::make('student_id')
                    ->label('USN'),
            ])
            ->filters([
                //
            ])
            ->headerActions([
                // CreateAction::make(),
                // AssociateAction::make(),
                Action::make('resend')
                    ->label('Resend Confirmation Email')
                    ->icon('heroicon-o-envelope')
                    ->color('warning')
                    ->visible(fn () => (bool) $this->getOwnerRecord()->email_resend_pending)
                    ->requiresConfirmation()
                    ->action(function () {
                        $registration = $this->getOwnerRecord();

                        if (ConfirmationMailer::sendForRegistration($registration)) {
                            $registration->update(['email_resend_pending' => false]);

                            Notification::make()
                                ->title('Confirmation email resent to '.$registration->contact_email)
                                ->success()
                                ->send();
                        } else {
                            Notification::make()
                                ->title('Could not resend — registration is not marked as paid.')
                                ->danger()
                                ->send();
                        }
                    }),
            ])
            ->recordActions([
                EditAction::make()
                    ->label('Edit Email')
                    // Only the primary contact's email drives the confirmation email
                    // (registration.contact_email), so only that row is editable —
                    // for individual registrations the sole participant is always primary.
                    ->visible(fn ($record) => (bool) $record->is_primary)
                    ->form([
                        TextInput::make('email')
                            ->label('Email Address')
                            ->email()
                            ->required()
                            ->maxLength(255),
                    ])
                    ->after(function ($record) {
                        $registration = $this->getOwnerRecord();
                        $registration->contact_email = $record->email;
                        $registration->email_resend_pending = true;
                        $registration->save();
                    }),
                // DissociateAction::make(),
                // DeleteAction::make(),
            ])
            ->toolbarActions([
                BulkActionGroup::make([
                    DissociateBulkAction::make(),
                    DeleteBulkAction::make(),
                ]),
            ]);
    }
}
