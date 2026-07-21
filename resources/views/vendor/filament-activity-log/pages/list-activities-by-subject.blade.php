@php
    use \Illuminate\Support\Js;

    $formatActivityValue = function ($value) {
        if (is_string($value) && preg_match('/^\d{4}-\d{2}-\d{2}([T ]\d{2}:\d{2}(:\d{2})?)?(\.\d+)?(Z)?$/', $value)) {
            try {
                $date = \Illuminate\Support\Carbon::parse($value);

                return str_contains($value, ':') ? $date->format('d-m-Y, h:i:s A') : $date->format('d-m-Y');
            } catch (\Throwable) {
                return $value;
            }
        }

        return $value;
    };
@endphp
<x-filament-panels::page>
    <style>
        .act-timeline { position: relative; }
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
        .act-changes { margin-top: 0.75rem; border-radius: 0.75rem; border: 1px solid rgba(255,255,255,0.1); overflow: hidden; }
        .act-change-row { display: flex; flex-wrap: wrap; align-items: center; gap: 0.75rem; padding: 0.625rem 1rem; border-top: 1px solid rgba(255,255,255,0.1); }
        .act-change-row:first-child { border-top: none; }
        .act-change-row:nth-child(even) { background: rgba(255,255,255,0.02); }
        .act-field-label { width: 8rem; flex-shrink: 0; font-size: 0.7rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.03em; color: rgba(255,255,255,0.5); }
        .act-diff { display: flex; flex-wrap: wrap; align-items: center; gap: 0.5rem; font-size: 0.875rem; min-width: 0; }
        .act-old { padding: 0.125rem 0.5rem; border-radius: 0.375rem; background: rgba(244, 63, 94, 0.12); color: rgb(251, 113, 133); text-decoration: line-through; }
        .act-new { padding: 0.125rem 0.5rem; border-radius: 0.375rem; background: rgba(34, 197, 94, 0.12); color: rgb(74, 222, 128); font-weight: 500; }
        .act-arrow { color: rgba(255,255,255,0.35); }
        .act-empty-value { font-style: italic; color: rgba(255,255,255,0.35); }
        .act-no-changes { margin-top: 0.25rem; font-size: 0.875rem; font-style: italic; color: rgba(255,255,255,0.4); }
        .act-empty-state { padding: 4rem 0; text-align: center; font-size: 0.875rem; color: rgba(255,255,255,0.4); }
    </style>

    <div class="act-timeline">
        @forelse($this->getActivities() as $activityItem)
            @php
                /* @var \Spatie\Activitylog\Models\Activity $activityItem */
                $changes = $activityItem->attribute_changes ?? collect();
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
                            {{ __('filament-activity-log::activities.events.' . $activityItem->event) }}
                            &middot;
                            {{ $activityItem->created_at->format(__('filament-activity-log::activities.default_datetime_format')) }}
                        </p>

                        @if ($this->canRestoreActivity() && $changes->isNotEmpty())
                            <x-filament::button
                                tag="button"
                                icon="heroicon-o-arrow-path-rounded-square"
                                labeled-from="sm"
                                size="xs"
                                color="gray"
                                wire:click="restoreActivity({{ Js::from($activityItem->getKey()) }})"
                            >
                                @lang('filament-activity-log::activities.table.restore')
                            </x-filament::button>
                        @endif
                    </div>

                    @if ($changes->isNotEmpty())
                        <div class="act-changes">
                            @foreach (data_get($changes, 'attributes', []) as $field => $change)
                                @php
                                    $oldValue = $changes['old'][$field] ?? '';
                                    $newValue = $changes['attributes'][$field] ?? '';
                                @endphp
                                <div class="act-change-row">
                                    <div class="act-field-label">{{ $this->getFieldLabel($field) }}</div>

                                    <div class="act-diff">
                                        <span class="act-old">
                                            @if (is_array($oldValue))
                                                {{ json_encode($oldValue, JSON_UNESCAPED_SLASHES) }}
                                            @elseif (is_bool($oldValue))
                                                {{ $oldValue ? 'true' : 'false' }}
                                            @elseif ($oldValue === '' || $oldValue === null)
                                                <span class="act-empty-value">empty</span>
                                            @else
                                                {{ $formatActivityValue($oldValue) }}
                                            @endif
                                        </span>

                                        <span class="act-arrow">&rarr;</span>

                                        <span class="act-new">
                                            @if (is_array($newValue))
                                                {{ json_encode($newValue, JSON_UNESCAPED_SLASHES) }}
                                            @elseif (is_bool($newValue))
                                                {{ $newValue ? 'true' : 'false' }}
                                            @elseif ($newValue === '' || $newValue === null)
                                                <span class="act-empty-value">empty</span>
                                            @else
                                                {{ $formatActivityValue($newValue) }}
                                            @endif
                                        </span>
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
            <div class="act-empty-state">No activity has been recorded for this record yet.</div>
        @endforelse

        <x-filament::pagination
            currentPageOptionProperty="recordsPerPage"
            :page-options="$this->getRecordsPerPageSelectOptions()"
            :paginator="$this->getActivities()"
        />
    </div>
</x-filament-panels::page>
