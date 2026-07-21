<?php

namespace App\Models;

use Database\Factories\EventFactory;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Spatie\Activitylog\Models\Concerns\LogsActivity;
use Spatie\Activitylog\Support\LogOptions;

class Event extends Model
{
    /** @use HasFactory<EventFactory> */
    use HasFactory;

    use LogsActivity;

    protected $guarded = [];

    public function getActivitylogOptions(): LogOptions
    {
        return LogOptions::defaults()->logOnlyDirty()->logAll()->logExcept(['created_at', 'updated_at']);
    }

    /**
     * Get the category that owns the event.
     */
    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class);
    }

    /**
     * Get the registrations for the event.
     */
    public function registrations(): HasMany
    {
        return $this->hasMany(Registration::class);
    }

    /**
     * Get the coordinators assigned to this event.
     */
    public function coordinators(): BelongsToMany
    {
        return $this->belongsToMany(User::class, 'event_coordinators');
    }

    /**
     * Event IDs the currently authenticated user is scoped to see. Returns
     * null when the user isn't restricted (i.e. sees every event).
     */
    public static function visibleEventIdsFor(?User $user): ?array
    {
        if (! $user || ! $user->hasAnyRole(['event-coordinator', 'event-head']) || $user->hasAnyRole(['super_admin', 'core-team'])) {
            return null;
        }

        return $user->coordinatedEvents()->pluck('events.id')->all();
    }

    /**
     * Determine if individual registration is supported.
     */
    public function isIndividualSupported(): bool
    {
        return in_array($this->type, ['individual', 'both']);
    }

    /**
     * Determine if group registration is supported.
     */
    public function isGroupSupported(): bool
    {
        return in_array($this->type, ['group', 'both', 'duo']);
    }

    /**
     * Determine if both registration types are supported.
     */
    public function supportsBoth(): bool
    {
        return $this->type === 'both';
    }

    /**
     * Check if the event has capacity for more participants.
     */
    public function hasCapacity(): bool
    {
        if (is_null($this->max_participants)) {
            return true;
        }

        $paidParticipantsCount = Participant::whereHas('registration', function ($query) {
            $query->where('event_id', $this->id)
                ->where('payment_status', 'paid');
        })->count();

        return $paidParticipantsCount < $this->max_participants;
    }

    public function getBannerImageUrlAttribute()
    {
        return $this->banner_image
            ? asset('storage/'.$this->banner_image)
            : null;
    }

    public function isRegistrationOpen(): bool
    {
        return now()->lt($this->event_start_date->copy()->subDay()->endOfDay());
    }

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'price' => 'decimal:2',
            'first_price' => 'decimal:2',
            'second_price' => 'decimal:2',
            'third_price' => 'decimal:2',
            'difficulty' => 'integer',
            'event_start_date' => 'date:Y-m-d',
            'event_end_date' => 'date:Y-m-d',
            'start_time' => 'datetime:H:i',
            'end_time' => 'datetime:H:i',
            'is_active' => 'boolean',
        ];
    }
}
