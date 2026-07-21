<?php

namespace App\Filament\Resources\BulkRegistrations;

use App\Filament\Resources\BulkRegistrations\Pages\CreateBulkRegistration;
use App\Filament\Resources\BulkRegistrations\Pages\EditBulkRegistration;
use App\Filament\Resources\BulkRegistrations\Pages\ListBulkRegistrations;
use App\Filament\Resources\BulkRegistrations\Pages\ViewBulkRegistration;
use App\Filament\Resources\BulkRegistrations\RelationManagers\BulkParticipantsRelationManager;
use App\Filament\Resources\BulkRegistrations\Schemas\BulkRegistrationForm;
use App\Filament\Resources\BulkRegistrations\Schemas\BulkRegistrationInfolist;
use App\Filament\Resources\BulkRegistrations\Tables\BulkRegistrationsTable;
use App\Models\BulkRegistration;
use BackedEnum;
use Filament\Resources\Resource;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Table;

class BulkRegistrationResource extends Resource
{
    protected static ?string $model = BulkRegistration::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedBuildingLibrary;

    protected static string|\UnitEnum|null $navigationGroup = 'Registration Management';

    protected static ?string $navigationLabel = 'Bulk Registrations';

    public static function form(Schema $schema): Schema
    {
        return BulkRegistrationForm::configure($schema);
    }

    public static function table(Table $table): Table
    {
        return BulkRegistrationsTable::configure($table);
    }

    public static function infolist(Schema $schema): Schema
    {
        return BulkRegistrationInfolist::configure($schema);
    }

    public static function getRelations(): array
    {
        return [
            BulkParticipantsRelationManager::class,
        ];
    }

    public static function getPages(): array
    {
        return [
            'index' => ListBulkRegistrations::route('/'),
            'create' => CreateBulkRegistration::route('/create'),
            'view' => ViewBulkRegistration::route('/{record}'),
            'edit' => EditBulkRegistration::route('/{record}/edit'),
        ];
    }

    public static function getNavigationBadge(): ?string
    {
        return (string) static::getEloquentQuery()->count();
    }

    public static function getNavigationBadgeColor(): ?string
    {
        return 'success';
    }
}
