<?php

// app/Filament/Widgets/CategoryRegistrationsWidget.php

namespace App\Filament\Widgets;

use App\Models\Category;
use App\Models\Participant;
use App\Models\Registration;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Table;
use Filament\Widgets\TableWidget as BaseWidget;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;

class CategoryRegistrationsWidget extends BaseWidget
{
    protected static ?string $heading = 'Registrations by Category';

    protected static ?int $sort = 2;

    protected int|string|array $columnSpan = 'full';

    public static function canView(): bool
    {
        return Auth::user()?->hasAnyRole(['super_admin', 'core-team']) ?? false;
    }

    public function table(Table $table): Table
    {
        $isCoreteam = Auth::user()?->hasRole('core-team');

        return $table
            ->query(
                Category::query()
                    ->withCount([
                        'events as total_registrations' => fn (Builder $q) => $q->join('registrations', 'registrations.event_id', '=', 'events.id')
                            ->select(DB::raw('count(registrations.id)')),

                        'events as paid_registrations' => fn (Builder $q) => $q->join('registrations', 'registrations.event_id', '=', 'events.id')
                            ->where('registrations.payment_status', 'paid')
                            ->select(DB::raw('count(registrations.id)')),

                        'events as pending_registrations' => fn (Builder $q) => $q->join('registrations', 'registrations.event_id', '=', 'events.id')
                            ->where('registrations.payment_status', 'pending')
                            ->select(DB::raw('count(registrations.id)')),
                    ])
                    ->addSelect([
                        'revenue' => Registration::selectRaw('COALESCE(SUM(total_amount), 0)')
                            ->whereHas('event', fn ($q) => $q->whereColumn('events.category_id', 'categories.id'))
                            ->where('payment_status', 'paid'),

                        // Headcount, not registration count — a group/duo registration is one
                        // row but carries several participants.
                        'paid_participants' => Participant::query()
                            ->join('registrations', 'registrations.display_id', '=', 'participants.registration_id')
                            ->join('events', 'events.id', '=', 'registrations.event_id')
                            ->whereColumn('events.category_id', 'categories.id')
                            ->where('registrations.payment_status', 'paid')
                            ->selectRaw('count(participants.id)'),

                        'total_participants' => Participant::query()
                            ->join('registrations', 'registrations.display_id', '=', 'participants.registration_id')
                            ->join('events', 'events.id', '=', 'registrations.event_id')
                            ->whereColumn('events.category_id', 'categories.id')
                            ->selectRaw('count(participants.id)'),
                    ])
            )
            ->columns([
                TextColumn::make('name')
                    ->label('Category')
                    ->weight('bold')
                    ->color('warning')
                    ->sortable(),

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
                    ->label('Revenue Collected')
                    ->formatStateUsing(fn ($state) => '₹'.number_format($state, 0))
                    ->sortable(),
            ])
            ->paginated(false);
    }
}
