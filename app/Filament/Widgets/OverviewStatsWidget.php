<?php

// app/Filament/Widgets/OverviewStatsWidget.php

namespace App\Filament\Widgets;

use App\Models\BulkParticipant;
use App\Models\BulkRegistration;
use App\Models\Participant;
use App\Models\Registration;
use Filament\Widgets\StatsOverviewWidget as BaseWidget;
use Filament\Widgets\StatsOverviewWidget\Stat;
use Illuminate\Support\Facades\Auth;

/**
 * A single top-line summary combining direct registrations and bulk bookings —
 * the headline numbers a super_admin/core-team member wants at a glance,
 * before drilling into the "Direct Registrations" / "Bulk Registrations"
 * sections below.
 */
class OverviewStatsWidget extends BaseWidget
{
    protected static ?int $sort = -20;

    protected ?string $heading = 'Overview';

    public static function canView(): bool
    {
        return Auth::user()?->hasAnyRole(['super_admin', 'core-team']) ?? false;
    }

    protected function getColumns(): int
    {
        return 3;
    }

    protected function getStats(): array
    {
        $directRevenue = Registration::query()->where('payment_status', 'paid')->sum('total_amount');
        $bulkRevenue = BulkRegistration::query()->where('payment_status', 'paid')->sum('amount');

        $directRegistrations = Registration::query()->count();
        $bulkBookings = BulkRegistration::query()->count();

        $directParticipants = Participant::query()->count();
        $bulkParticipants = BulkParticipant::query()->count();

        return [
            Stat::make('Total Revenue', '₹'.number_format($directRevenue + $bulkRevenue, 0))
                ->description('Direct registrations + bulk bookings')
                ->color('success')
                ->icon('heroicon-o-banknotes'),

            Stat::make('Total Registrations', $directRegistrations + $bulkBookings)
                ->description("{$directRegistrations} direct · {$bulkBookings} bulk bookings")
                ->color('primary')
                ->icon('heroicon-o-clipboard-document-check'),

            Stat::make('Total People Registered', $directParticipants + $bulkParticipants)
                ->description("{$directParticipants} direct · {$bulkParticipants} via bulk")
                ->color('info')
                ->icon('heroicon-o-user-group'),
        ];
    }
}
