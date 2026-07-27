<?php

namespace App\Filament\Clusters\BulkRegistrations\Resources\BulkRegistrations\Schemas;

use Filament\Forms\Components\Select;
use Filament\Forms\Components\TextInput;
use Filament\Schemas\Components\Grid;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Schema;

class BulkRegistrationForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                Section::make('College Details')
                    ->schema([
                        TextInput::make('college_name')
                            ->required()
                            ->maxLength(255),
                        Grid::make(2)
                            ->schema([
                                TextInput::make('contact_person_name')
                                    ->required()
                                    ->maxLength(255),
                                TextInput::make('contact_email')
                                    ->email()
                                    ->required()
                                    ->maxLength(255),
                                TextInput::make('contact_phone')
                                    ->tel()
                                    ->required()
                                    ->maxLength(20),
                            ]),
                    ]),
                Section::make('Payment Information')
                    ->schema([
                        Grid::make(3)
                            ->schema([
                                TextInput::make('amount')
                                    ->numeric()
                                    ->prefix('₹')
                                    ->required(),
                                TextInput::make('payment_id')
                                    ->nullable()
                                    ->maxLength(255),
                                Select::make('payment_status')
                                    ->options([
                                        'pending' => 'Pending',
                                        'paid' => 'Paid',
                                        'failed' => 'Failed',
                                    ])
                                    ->required()
                                    ->default('pending'),
                            ]),
                        TextInput::make('razorpay_order_id')
                            ->disabled()
                            ->dehydrated()
                            ->maxLength(255),
                    ]),
            ]);
    }
}
