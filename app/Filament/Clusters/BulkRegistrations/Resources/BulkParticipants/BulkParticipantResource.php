<?php

namespace App\Filament\Clusters\BulkRegistrations\Resources\BulkParticipants;

use App\Filament\Clusters\BulkRegistrations\Resources\BulkParticipants\Pages\ListBulkParticipantActivities;
use App\Filament\Clusters\BulkRegistrations\Resources\BulkParticipants\Pages\ListBulkParticipants;
use App\Filament\Clusters\BulkRegistrations\Resources\BulkParticipants\Pages\ViewBulkParticipant;
use App\Models\BulkParticipant;
use App\Models\Event;
use BackedEnum;
use Filament\Actions\ViewAction;
use Filament\Infolists\Components\TextEntry;
use Filament\Pages\Enums\SubNavigationPosition;
use Filament\Resources\Pages\Page;
use Filament\Resources\Resource;
use Filament\Schemas\Components\Grid;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Filters\SelectFilter;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Facades\Auth;
use App\Filament\Clusters\BulkRegistrations\BulkRegistrationsCluster;

class BulkParticipantResource extends Resource
{
    protected static ?string $model = BulkParticipant::class;

    protected static ?string $cluster = BulkRegistrationsCluster::class;

    protected static ?int $navigationSort = 2;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedUserGroup;

    // protected static string|\UnitEnum|null $navigationGroup = 'Registration Management';

    protected static ?string $navigationLabel = 'Bulk Participants';

    public static function canCreate(): bool
    {
        return false;
    }

    public static function canEdit($record): bool
    {
        // Editing stays on BulkParticipantsRelationManager (on the Bulk Registration
        // view page), scoped to the coordinator's assigned event(s) there.
        return false;
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                TextColumn::make('bulkRegistration.display_id')
                    ->label('Bulk Reg ID')
                    ->sortable(),
                TextColumn::make('bulkRegistration.college_name')
                    ->label('College')
                    ->searchable()
                    ->sortable(),
                TextColumn::make('event.name')
                    ->label('Event')
                    ->searchable()
                    ->sortable(),
                TextColumn::make('name')
                    ->searchable()
                    ->sortable(),
                TextColumn::make('email')
                    ->searchable(),
                TextColumn::make('phone'),
                TextColumn::make('student_id')
                    ->label('USN')
                    ->searchable(),
            ])
            ->filters([
                SelectFilter::make('event')
                    ->relationship('event', 'name'),
            ])
            ->recordActions([
                ViewAction::make(),
            ]);
    }

    public static function infolist(Schema $schema): Schema
    {
        return $schema
            ->components([
                Section::make('Bulk Participant Details')
                    ->schema([
                        Grid::make(2)
                            ->schema([
                                TextEntry::make('bulkRegistration.display_id')
                                    ->label('Bulk Reg ID'),
                                TextEntry::make('bulkRegistration.college_name')
                                    ->label('College'),
                                TextEntry::make('event.name')
                                    ->label('Event'),
                                TextEntry::make('name'),
                                TextEntry::make('email')
                                    ->placeholder('—')
                                    ->copyable(),
                                TextEntry::make('phone')
                                    ->placeholder('—'),
                                TextEntry::make('student_id')
                                    ->label('USN')
                                    ->placeholder('—'),
                            ]),
                    ]),
            ]);
    }

    public static function getRelations(): array
    {
        return [
            //
        ];
    }

    public static function getPages(): array
    {
        return [
            'index' => ListBulkParticipants::route('/'),
            'view' => ViewBulkParticipant::route('/{record}'),
            'activity' => ListBulkParticipantActivities::route('/{record}/activity'),
        ];
    }

    public static function getRecordSubNavigation(Page $page): array
    {
        return $page->generateNavigationItems([
            ViewBulkParticipant::class,
            ListBulkParticipantActivities::class,
        ]);
    }

    public static function getSubNavigationPosition(): SubNavigationPosition
    {
        return SubNavigationPosition::Top;
    }

    public static function getNavigationBadge(): ?string
    {
        return (string) static::getEloquentQuery()->count();
    }

    public static function getNavigationBadgeColor(): ?string
    {
        return 'success';
    }

    public static function getEloquentQuery(): Builder
    {
        $query = parent::getEloquentQuery();

        $eventIds = Event::visibleEventIdsFor(Auth::user());

        if ($eventIds !== null) {
            $query->whereIn('event_id', $eventIds);
        }

        return $query;
    }
}
