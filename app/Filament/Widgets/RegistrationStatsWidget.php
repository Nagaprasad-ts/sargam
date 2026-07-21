<?php

// app/Filament/Widgets/RegistrationStatsWidget.php

namespace App\Filament\Widgets;

use App\Models\Event;
use App\Models\Participant;
use App\Models\Registration;
use Filament\Widgets\StatsOverviewWidget as BaseWidget;
use Filament\Widgets\StatsOverviewWidget\Stat;
use Illuminate\Support\Facades\Auth;

class RegistrationStatsWidget extends BaseWidget
{
    protected static ?int $sort = -1;

    protected ?string $heading = 'Direct Registrations';

    public static function canView(): bool
    {
        return Auth::user()?->hasAnyRole(['super_admin', 'core-team', 'event-coordinator', 'event-head']);
    }

    protected function getColumns(): int
    {
        return Auth::user()?->hasRole('core-team') ? 5 : 3;
    }

    protected function getStats(): array
    {
        $isCoreteam = Auth::user()?->hasRole('core-team');
        $eventIds = Event::visibleEventIdsFor(Auth::user());

        $baseQuery = Registration::query();
        if ($isCoreteam) {
            $baseQuery->where('payment_status', 'paid');
        }
        if ($eventIds !== null) {
            $baseQuery->whereIn('event_id', $eventIds);
        }

        $total = (clone $baseQuery)->count();
        $paid = (clone $baseQuery)->where('payment_status', 'paid')->count();
        $pending = $isCoreteam ? 0 : (clone $baseQuery)->where('payment_status', 'pending')->count();
        $totalRevenue = (clone $baseQuery)->where('payment_status', 'paid')->sum('total_amount');

        // A registration is one row but can carry many people (group/duo) — so
        // headcount is tracked alongside the registration count, not as a
        // competing top-level metric.
        $totalParticipants = Participant::query()
            ->when($isCoreteam, fn ($q) => $q->whereHas('registration', fn ($r) => $r->where('payment_status', 'paid')))
            ->when($eventIds !== null, fn ($q) => $q->whereHas('registration', fn ($r) => $r->whereIn('event_id', $eventIds)))
            ->count();

        $stats = [
            Stat::make('Total Registrations', $total)
                ->description('All registrations')
                ->color('primary')
                ->icon('heroicon-o-users'),

            Stat::make('Total Participants', $totalParticipants)
                ->description('Headcount across all registrations')
                ->color('info')
                ->icon('heroicon-o-user-group'),

            Stat::make('Paid Registrations', $paid)
                ->description('Payment confirmed')
                ->color('success')
                ->icon('heroicon-o-check-circle'),

            Stat::make('Direct Revenue', '₹'.number_format($totalRevenue, 0))
                ->description('From individual/group registrations')
                ->color('warning')
                ->icon('heroicon-o-currency-rupee'),
        ];

        $stats[] = Stat::make(
            'Active Events',
            Event::where('is_active', true)
                ->when($eventIds !== null, fn ($q) => $q->whereIn('id', $eventIds))
                ->count()
        )
            ->description('Currently open for registration')
            ->color('gray')
            ->icon('heroicon-o-calendar');

        if (! $isCoreteam) {
            $stats[] = Stat::make('Pending Payments', $pending)
                ->description('Awaiting payment')
                ->color('danger')
                ->icon('heroicon-o-clock');
        }

        return $stats;
    }
}
