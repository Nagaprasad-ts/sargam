<?php

// app/Filament/Widgets/EventRegistrationsWidget.php

namespace App\Filament\Widgets;

use App\Models\Event;
use App\Models\Participant;
use App\Models\Registration;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Filters\SelectFilter;
use Filament\Tables\Table;
use Filament\Widgets\TableWidget as BaseWidget;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Facades\Auth;

class EventRegistrationsWidget extends BaseWidget
{
    protected static ?string $heading = 'Registrations by Event';

    protected static ?int $sort = 3;

    protected int|string|array $columnSpan = 'full';

    public static function canView(): bool
    {
        return Auth::user()?->hasAnyRole(['super_admin', 'core-team', 'event-coordinator', 'event-head']);
    }

    public function table(Table $table): Table
    {
        $isCoreteam = Auth::user()?->hasRole('core-team');
        $eventIds = Event::visibleEventIdsFor(Auth::user());

        return $table
            ->query(
                Event::query()
                    ->when($eventIds !== null, fn (Builder $q) => $q->whereIn('id', $eventIds))
                    ->withCount([
                        'registrations as total_registrations',
                        'registrations as paid_registrations' => fn (Builder $q) => $q->where('payment_status', 'paid'),
                        'registrations as pending_registrations' => fn (Builder $q) => $q->where('payment_status', 'pending'),
                    ])
                    ->addSelect([
                        // Headcount, not registration count — a group/duo registration is one
                        // row but carries several participants.
                        'paid_participants' => Participant::query()
                            ->join('registrations', 'registrations.display_id', '=', 'participants.registration_id')
                            ->whereColumn('registrations.event_id', 'events.id')
                            ->where('registrations.payment_status', 'paid')
                            ->selectRaw('count(participants.id)'),

                        'total_participants' => Participant::query()
                            ->join('registrations', 'registrations.display_id', '=', 'participants.registration_id')
                            ->whereColumn('registrations.event_id', 'events.id')
                            ->selectRaw('count(participants.id)'),
                    ])
                    ->where('is_active', true)
                    ->orderByDesc('paid_registrations')
            )
            ->columns([
                TextColumn::make('name')
                    ->label('Event')
                    ->description(fn ($record) => $record->category?->name)
                    ->searchable()
                    ->sortable(),

                TextColumn::make('type')
                    ->label('Type')
                    ->weight('bold')
                    ->color('gray')
                    ->formatStateUsing(fn ($state) => ucfirst($state)),

                TextColumn::make('paid_registrations')
                    ->label('Paid')
                    ->weight('bold')
                    ->color('success')
                    ->description(fn ($record) => $record->paid_participants.' people')
                    ->sortable(),

                ...($isCoreteam ? [] : [
                    TextColumn::make('pending_registrations')
                        ->label('Pending')
                        ->weight('bold')
                        ->color('warning')
                        ->sortable(),

                    TextColumn::make('total_registrations')
                        ->label('Total')
                        ->weight('bold')
                        ->color('primary')
                        ->description(fn ($record) => $record->total_participants.' people')
                        ->sortable(),
                ]),

                TextColumn::make('revenue')
                    ->label('Revenue')
                    ->getStateUsing(fn ($record) => '₹'.number_format(
                        Registration::where('event_id', $record->id)
                            ->where('payment_status', 'paid')
                            ->sum('total_amount'),
                        0
                    )
                    )
                    ->sortable(),
            ])
            ->filters([
                SelectFilter::make('type')
                    ->label('Type')
                    ->options([
                        'individual' => 'Individual',
                        'duo' => 'Duo',
                        'group' => 'Group',
                        'both' => 'Both',
                    ]),
            ])
            ->paginated(false);
    }
}
