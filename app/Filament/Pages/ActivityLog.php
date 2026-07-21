<?php

namespace App\Filament\Pages;

use App\Models\Category;
use App\Models\Event;
use App\Models\Participant;
use App\Models\Registration;
use BackedEnum;
use BezhanSalleh\FilamentShield\Traits\HasPageShield;
use Filament\Facades\Filament;
use Filament\Pages\Page;
use Filament\Support\Icons\Heroicon;
use Illuminate\Support\Carbon;
use Livewire\WithPagination;
use Spatie\Activitylog\Models\Activity;

class ActivityLog extends Page
{
    use HasPageShield;
    use WithPagination;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedClock;

    protected static string|\UnitEnum|null $navigationGroup = 'Admin Controls';

    protected static ?int $navigationSort = 100;

    protected string $view = 'filament.pages.activity-log';

    public ?string $subjectType = null;

    public ?string $event = null;

    public int $recordsPerPage = 15;

    public static function getNavigationLabel(): string
    {
        return 'Activity Log';
    }

    public function getTitle(): string
    {
        return 'Activity Log';
    }

    public function updatedSubjectType(): void
    {
        $this->resetPage();
    }

    public function updatedEvent(): void
    {
        $this->resetPage();
    }

    public static function subjectTypeOptions(): array
    {
        return [
            Event::class => 'Event',
            Registration::class => 'Registration',
            Participant::class => 'Participant',
            Category::class => 'Category',
        ];
    }

    public static function subjectLabel(?string $type): string
    {
        return static::subjectTypeOptions()[$type] ?? class_basename((string) $type);
    }

    public function subjectUrl(Activity $activity): ?string
    {
        if (! $activity->subject) {
            return null;
        }

        $resource = Filament::getModelResource($activity->subject_type);

        return $resource ? $resource::getUrl('view', ['record' => $activity->subject]) : null;
    }

    public function subjectRecordLabel(Activity $activity): string
    {
        return $activity->subject?->name
            ?? $activity->subject?->email
            ?? ('#'.$activity->subject_id);
    }

    public static function formatValue(mixed $value): string
    {
        if (is_array($value)) {
            return json_encode($value, JSON_UNESCAPED_SLASHES);
        }

        if (is_bool($value)) {
            return $value ? 'true' : 'false';
        }

        if ($value === null || $value === '') {
            return 'empty';
        }

        if (is_string($value) && preg_match('/^\d{4}-\d{2}-\d{2}([T ]\d{2}:\d{2}(:\d{2})?)?(\.\d+)?(Z)?$/', $value)) {
            try {
                $date = Carbon::parse($value);

                return str_contains($value, ':') ? $date->format('d-m-Y, h:i:s A') : $date->format('d-m-Y');
            } catch (\Throwable) {
                return (string) $value;
            }
        }

        return (string) $value;
    }

    public function getActivities()
    {
        return Activity::query()
            ->with(['causer', 'subject'])
            ->when($this->subjectType, fn ($q) => $q->where('subject_type', $this->subjectType))
            ->when($this->event, fn ($q) => $q->where('event', $this->event))
            ->latest()
            ->paginate($this->recordsPerPage);
    }
}
