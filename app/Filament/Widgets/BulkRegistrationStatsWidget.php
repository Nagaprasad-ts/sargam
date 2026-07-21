<?php

// app/Filament/Widgets/BulkRegistrationStatsWidget.php

namespace App\Filament\Widgets;

use App\Models\BulkParticipant;
use App\Models\BulkRegistration;
use Filament\Widgets\StatsOverviewWidget as BaseWidget;
use Filament\Widgets\StatsOverviewWidget\Stat;
use Illuminate\Support\Facades\Auth;

class BulkRegistrationStatsWidget extends BaseWidget
{
    protected static ?int $sort = 0;

    protected ?string $heading = 'Bulk Registrations';

    public static function canView(): bool
    {
        return Auth::user()?->hasAnyRole(['super_admin', 'core-team']) ?? false;
    }

    protected function getColumns(): int
    {
        return 4;
    }

    protected function getStats(): array
    {
        $total = BulkRegistration::query()->count();
        $paid = BulkRegistration::query()->where('payment_status', 'paid')->count();
        $pending = BulkRegistration::query()->where('payment_status', 'pending')->count();
        $bulkRevenue = BulkRegistration::query()->where('payment_status', 'paid')->sum('amount');
        $participantsAdded = BulkParticipant::query()->count();

        return [
            Stat::make('Bulk Bookings', $total)
                ->description($pending > 0 ? "{$pending} pending payment" : 'All colleges')
                ->color('primary')
                ->icon('heroicon-o-building-library'),

            Stat::make('Paid Bulk Bookings', $paid)
                ->description('Payment confirmed')
                ->color('success')
                ->icon('heroicon-o-check-circle'),

            Stat::make('Bulk Participants Added', $participantsAdded)
                ->description('Filled in by coordinators so far')
                ->color('info')
                ->icon('heroicon-o-user-group'),

            Stat::make('Bulk Revenue', '₹'.number_format($bulkRevenue, 0))
                ->description('From bulk booking flat fees')
                ->color('warning')
                ->icon('heroicon-o-currency-rupee'),
        ];
    }
}
