<?php

// app/Filament/Widgets/BulkRegistrationsWidget.php

namespace App\Filament\Widgets;

use App\Models\BulkRegistration;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Filters\SelectFilter;
use Filament\Tables\Table;
use Filament\Widgets\TableWidget as BaseWidget;
use Illuminate\Support\Facades\Auth;

class BulkRegistrationsWidget extends BaseWidget
{
    protected static ?string $heading = 'Bulk Registrations';

    protected static ?int $sort = 5;

    protected int|string|array $columnSpan = 'full';

    public static function canView(): bool
    {
        return Auth::user()?->hasAnyRole(['super_admin', 'core-team']) ?? false;
    }

    public function table(Table $table): Table
    {
        return $table
            ->query(
                BulkRegistration::query()->withCount('bulkParticipants')
            )
            ->columns([
                TextColumn::make('college_name')
                    ->label('College')
                    ->searchable()
                    ->sortable(),
                TextColumn::make('contact_person_name')
                    ->label('Contact')
                    ->searchable(),
                TextColumn::make('amount')
                    ->money('INR')
                    ->sortable(),
                TextColumn::make('payment_status')
                    ->badge()
                    ->color(fn (string $state): string => match ($state) {
                        'paid' => 'success',
                        'pending' => 'warning',
                        'failed' => 'danger',
                    })
                    ->sortable(),
                TextColumn::make('bulk_participants_count')
                    ->label('Participants Added')
                    ->weight('bold')
                    ->color('info')
                    ->sortable(),
                TextColumn::make('created_at')
                    ->dateTime()
                    ->sortable()
                    ->toggleable(isToggledHiddenByDefault: true),
            ])
            ->filters([
                SelectFilter::make('payment_status')
                    ->options([
                        'pending' => 'Pending',
                        'paid' => 'Paid',
                        'failed' => 'Failed',
                    ]),
            ])
            ->paginated(false);
    }
}
