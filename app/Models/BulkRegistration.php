<?php

namespace App\Models;

use App\Models\Concerns\HasDisplayId;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Spatie\Activitylog\Models\Concerns\LogsActivity;
use Spatie\Activitylog\Support\LogOptions;

class BulkRegistration extends Model
{
    use HasDisplayId;
    use HasFactory;
    use LogsActivity;

    protected $guarded = [];

    public function getActivitylogOptions(): LogOptions
    {
        return LogOptions::defaults()->logOnlyDirty()->logAll()->logExcept(['created_at', 'updated_at']);
    }

    protected static function displayIdPrefix(): string
    {
        return 'SRGM-BULK-';
    }

    public function bulkParticipants(): HasMany
    {
        return $this->hasMany(BulkParticipant::class, 'bulk_registration_id', 'display_id');
    }

    protected function casts(): array
    {
        return [
            'amount' => 'decimal:2',
            'email_resend_pending' => 'boolean',
        ];
    }
}
