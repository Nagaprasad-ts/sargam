<?php

namespace App\Filament\Resources\Participants\Schemas;

use Filament\Forms\Components\Select;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Infolists\Components\TextEntry;
use Filament\Schemas\Schema as FilamentSchema;

class ParticipantForm
{
    public static function configure(FilamentSchema $schema): FilamentSchema
    {
        return $schema
            ->components([
                Select::make('registration_id')
                    ->relationship('registration', 'display_id')
                    ->required()
                    ->searchable(),

                TextInput::make('name')
                    ->required()
                    ->maxLength(255),

                TextInput::make('email')
                    ->email()
                    ->maxLength(255),

                TextInput::make('phone')
                    ->tel()
                    ->maxLength(20),

                TextInput::make('student_id')
                    ->label('Student ID / USN')
                    ->maxLength(255),

                TextInput::make('college_name')
                    ->label('College Name')
                    ->maxLength(255),

                Toggle::make('is_primary')
                    ->label('Primary Contact'),

                TextEntry::make('display_id')
                    ->label('Participant ID'),

                TextEntry::make('event_name')
                    ->label('Event')
                    ->state(fn ($record) => $record?->registration?->event?->name ?? '—'),
            ]);
    }
}
