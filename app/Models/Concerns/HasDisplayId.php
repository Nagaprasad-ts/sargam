<?php

namespace App\Models\Concerns;

use Illuminate\Support\Str;

/**
 * Generates a permanent, human-friendly public ID (e.g. SRGM-4K9QX2FA) once,
 * at creation time, and persists it to the `display_id` column. Unlike a hash
 * derived from the internal auto-increment id, this value is random (carries
 * no information about the row count/order) and never changes afterwards —
 * safe to print on receipts, certificates, or confirmation emails.
 */
trait HasDisplayId
{
    protected static function bootHasDisplayId(): void
    {
        static::creating(function ($model) {
            if (empty($model->display_id)) {
                $model->display_id = static::generateUniqueDisplayId();
            }
        });
    }

    protected static function generateUniqueDisplayId(): string
    {
        do {
            $candidate = static::displayIdPrefix().Str::upper(Str::random(8));
        } while (static::query()->where('display_id', $candidate)->exists());

        return $candidate;
    }

    /**
     * The prefix each model prepends to its random display ID, e.g. 'SRGM-'.
     */
    abstract protected static function displayIdPrefix(): string;
}
