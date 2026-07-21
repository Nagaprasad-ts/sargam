<x-filament-panels::page>
    <style>
        .act-timeline { position: relative; }
        .act-filters { display: flex; flex-wrap: wrap; gap: 0.75rem; margin-bottom: 1.5rem; }
        .act-filters select {
            background: #18181b; border: 1px solid rgba(255,255,255,0.1);
            border-radius: 0.5rem; padding: 0.4rem 0.75rem; font-size: 0.875rem; color: #e4e4e7;
            color-scheme: dark;
        }
        .act-filters select option {
            background: #18181b; color: #e4e4e7;
        }
        @media (prefers-color-scheme: light) {
            .act-filters select { background: #fff; color: #18181b; color-scheme: light; }
            .act-filters select option { background: #fff; color: #18181b; }
        }
        .act-item { display: flex; gap: 1rem; padding-bottom: 2rem; }
        .act-rail { display: flex; flex-direction: column; align-items: center; }
        .act-avatar {
            display: flex; align-items: center; justify-content: center;
            width: 2.25rem; height: 2.25rem; flex-shrink: 0; border-radius: 9999px;
            background: rgba(245, 158, 11, 0.15); color: rgb(245, 158, 11);
            box-shadow: inset 0 0 0 1px rgba(245, 158, 11, 0.3);
            font-size: 0.75rem; font-weight: 700; text-transform: uppercase;
        }
        .act-line { margin-top: 0.25rem; width: 1px; flex: 1; background: rgba(255,255,255,0.1); }
        .act-body { flex: 1; padding-top: 0.25rem; min-width: 0; }
        .act-meta { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 0.5rem; }
        .act-meta-text { font-size: 0.875rem; color: rgba(255,255,255,0.6); }
        .act-meta-text strong { color: #fff; font-weight: 600; }
        .act-meta-text a { color: rgb(245, 158, 11); text-decoration: none; }
        .act-meta-text a:hover { text-decoration: underline; }
        .act-tag {
            display: inline-block; padding: 0.05rem 0.5rem; border-radius: 0.375rem;
            font-size: 0.7rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.02em;
            background: rgba(255,255,255,0.06); color: rgba(255,255,255,0.55);
        }
        .act-changes { margin-top: 0.75rem; border-radius: 0.75rem; border: 1px solid rgba(255,255,255,0.1); overflow: hidden; }
        .act-change-row { display: flex; flex-wrap: wrap; align-items: center; gap: 0.75rem; padding: 0.625rem 1rem; border-top: 1px solid rgba(255,255,255,0.1); }
        .act-change-row:first-child { border-top: none; }
        .act-change-row:nth-child(even) { background: rgba(255,255,255,0.02); }
        .act-field-label { width: 8rem; flex-shrink: 0; font-size: 0.7rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.03em; color: rgba(255,255,255,0.5); }
        .act-diff { display: flex; flex-wrap: wrap; align-items: center; gap: 0.5rem; font-size: 0.875rem; min-width: 0; }
        .act-old { padding: 0.125rem 0.5rem; border-radius: 0.375rem; background: rgba(244, 63, 94, 0.12); color: rgb(251, 113, 133); text-decoration: line-through; }
        .act-new { padding: 0.125rem 0.5rem; border-radius: 0.375rem; background: rgba(34, 197, 94, 0.12); color: rgb(74, 222, 128); font-weight: 500; }
        .act-arrow { color: rgba(255,255,255,0.35); }
        .act-no-changes { margin-top: 0.25rem; font-size: 0.875rem; font-style: italic; color: rgba(255,255,255,0.4); }
        .act-empty-state { padding: 4rem 0; text-align: center; font-size: 0.875rem; color: rgba(255,255,255,0.4); }
        .act-pagination { margin-top: 1rem; }
    </style>

    <div class="act-filters">
        <select wire:model.live="subjectType">
            <option value="">All record types</option>
            @foreach (\App\Filament\Pages\ActivityLog::subjectTypeOptions() as $type => $label)
                <option value="{{ $type }}">{{ $label }}</option>
            @endforeach
        </select>

        <select wire:model.live="event">
            <option value="">All actions</option>
            <option value="created">Created</option>
            <option value="updated">Updated</option>
            <option value="deleted">Deleted</option>
        </select>
    </div>

    <div class="act-timeline">
        @php $activities = $this->getActivities(); @endphp

        @forelse ($activities as $activityItem)
            @php
                $attributes = data_get($activityItem->attribute_changes, 'attributes', []);
                $old = data_get($activityItem->attribute_changes, 'old', []);
                $subjectUrl = $this->subjectUrl($activityItem);
            @endphp

            <div class="act-item">
                <div class="act-rail">
                    <div class="act-avatar">{{ Str::substr($activityItem->causer->name ?? 'S', 0, 1) }}</div>
                    @unless ($loop->last)
                        <div class="act-line"></div>
                    @endunless
                </div>

                <div class="act-body">
                    <div class="act-meta">
                        <p class="act-meta-text">
                            <strong>{{ $activityItem->causer?->name ?? 'System' }}</strong>
                            {{ ucfirst($activityItem->event) }}
                            <span class="act-tag">{{ static::subjectLabel($activityItem->subject_type) }}</span>
                            @if ($subjectUrl)
                                <a href="{{ $subjectUrl }}" wire:navigate>{{ $this->subjectRecordLabel($activityItem) }}</a>
                            @else
                                {{ $this->subjectRecordLabel($activityItem) }}
                            @endif
                            &middot;
                            {{ $activityItem->created_at->format('d-m-Y, h:i:s A') }}
                        </p>
                    </div>

                    @if (! empty($attributes))
                        <div class="act-changes">
                            @foreach ($attributes as $field => $newValue)
                                <div class="act-change-row">
                                    <div class="act-field-label">{{ $field }}</div>
                                    <div class="act-diff">
                                        <span class="act-old">{{ static::formatValue($old[$field] ?? null) }}</span>
                                        <span class="act-arrow">&rarr;</span>
                                        <span class="act-new">{{ static::formatValue($newValue) }}</span>
                                    </div>
                                </div>
                            @endforeach
                        </div>
                    @else
                        <p class="act-no-changes">No field changes recorded.</p>
                    @endif
                </div>
            </div>
        @empty
            <div class="act-empty-state">No activity has been recorded yet.</div>
        @endforelse

        <div class="act-pagination">
            {{ $activities->links() }}
        </div>
    </div>
</x-filament-panels::page>
