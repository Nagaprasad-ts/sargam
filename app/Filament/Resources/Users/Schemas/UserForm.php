<?php

namespace App\Filament\Resources\Users\Schemas;

use Filament\Forms\Components\DateTimePicker;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\TextInput;
use Filament\Schemas\Schema;

class UserForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                TextInput::make('name')
                    ->required(),
                TextInput::make('email')
                    ->label('Email address')
                    ->email()
                    ->required(),
                DateTimePicker::make('email_verified_at'),
                TextInput::make('password')
                    ->password()
                    ->required(),
                Select::make('roles')
                    ->relationship('roles', 'name')
                    ->preload()
                    ->searchable(),
                Select::make('coordinatedEvents')
                    ->label('Assigned Events')
                    ->helperText('Events this user can see and manage as a coordinator. Only relevant for the "event-coordinator" or "event-head" role.')
                    ->relationship('coordinatedEvents', 'name')
                    ->multiple()
                    ->preload()
                    ->searchable(),
            ]);
    }
}
