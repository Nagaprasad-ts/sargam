<?php

namespace App\Filament\Clusters\BulkRegistrations\Resources\BulkRegistrations\RelationManagers;

use App\Mail\RegistrationConfirmationMail;
use App\Models\Event;
use App\Models\Participant;
use App\Models\Registration;
use Filament\Actions\BulkActionGroup;
use Filament\Actions\CreateAction;
use Filament\Actions\DeleteAction;
use Filament\Actions\DeleteBulkAction;
use Filament\Actions\EditAction;
use Filament\Forms\Components\Repeater;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\TextInput;
use Filament\Notifications\Notification;
use Filament\Resources\RelationManagers\RelationManager;
use Filament\Schemas\Components\Utilities\Get;
use Filament\Schemas\Components\Utilities\Set;
use Filament\Schemas\Schema;
use Filament\Support\Exceptions\Halt;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Table;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Mail;

class BulkParticipantsRelationManager extends RelationManager
{
    protected static string $relationship = 'bulkParticipants';

    /**
     * Filament makes relation managers read-only by default on View pages.
     * Coordinators only ever reach the Bulk Registration View page, so that
     * default would silently hide Create/Edit here even though the
     * BulkParticipantPolicy + role permissions already govern access properly.
     */
    public function isReadOnly(): bool
    {
        return false;
    }

    /**
     * Used only by EditAction (correcting a single already-created participant).
     * Creating a whole team happens via the Repeater-based schema on CreateAction below.
     */
    public function form(Schema $schema): Schema
    {
        return $schema
            ->components([
                Select::make('event_id')
                    ->options(fn () => $this->visibleEventOptions())
                    ->searchable()
                    ->preload()
                    ->required()
                    ->live()
                    ->helperText(fn ($state, $record) => $this->eventCapacityHint($state, $record?->id)),
                TextInput::make('name')
                    ->required()
                    ->maxLength(255),
                TextInput::make('email')
                    ->email()
                    ->nullable()
                    ->maxLength(255),
                TextInput::make('phone')
                    ->tel()
                    ->nullable()
                    ->maxLength(20),
                TextInput::make('student_id')
                    ->label('Student ID / USN')
                    ->nullable()
                    ->maxLength(255),
            ]);
    }

    public function table(Table $table): Table
    {
        return $table
            ->recordTitleAttribute('name')
            ->columns([
                TextColumn::make('event.name')
                    ->label('Event')
                    ->searchable()
                    ->sortable(),
                TextColumn::make('name')
                    ->searchable()
                    ->sortable(),
                TextColumn::make('email')
                    ->searchable(),
                TextColumn::make('phone'),
                TextColumn::make('student_id')
                    ->label('USN'),
            ])
            ->headerActions([
                CreateAction::make()
                    ->label('New Bulk Participant')
                    ->modalHeading('Add Team for an Event')
                    ->modalSubmitActionLabel('Create and Send Mail')
                    ->createAnother(false)
                    ->slideOver()
                    // Nothing left to add once every visible event already has a team —
                    // for a coordinator scoped to a single event, this hides the button
                    // as soon as that one team is submitted. super_admin/core-team are
                    // never restricted this way — they can add to any event at any time.
                    ->visible(fn () => $this->isPrivileged() || $this->visibleEventOptions(excludeUsedEvents: true)->isNotEmpty())
                    ->schema([
                        Select::make('event_id')
                            ->label('Event')
                            // Once an event already has a team submitted for this bulk
                            // registration, it drops off the list for coordinators — one
                            // team per event. super_admin/core-team can pick any event,
                            // including ones that already have a team, at any time.
                            ->options(fn () => $this->visibleEventOptions(excludeUsedEvents: ! $this->isPrivileged()))
                            // A coordinator scoped to exactly one remaining event doesn't need
                            // to pick it — auto-select it and lock the field.
                            ->default(fn () => $this->isPrivileged() ? null : $this->soleRemainingEventId())
                            ->disabled(fn () => ! $this->isPrivileged() && filled($this->soleRemainingEventId()))
                            ->dehydrated()
                            ->searchable()
                            ->preload()
                            ->required()
                            ->live()
                            ->afterStateHydrated(function ($state, Set $set) {
                                if ($state) {
                                    $this->populateMembersForEvent($state, $set);
                                }
                            })
                            ->afterStateUpdated(fn ($state, Set $set) => $this->populateMembersForEvent($state, $set))
                            ->helperText(fn ($state) => $this->eventCapacityHint($state)),
                        Repeater::make('members')
                            ->label('Team Members')
                            ->visible(fn (Get $get) => filled($get('event_id')))
                            ->schema([
                                TextInput::make('name')
                                    ->required()
                                    ->maxLength(255),
                                TextInput::make('email')
                                    ->email()
                                    ->required()
                                    ->maxLength(255),
                                TextInput::make('phone')
                                    ->tel()
                                    ->required()
                                    ->maxLength(20),
                                TextInput::make('student_id')
                                    ->label('Student ID / USN')
                                    ->required()
                                    ->maxLength(255),
                            ])
                            ->columns(2)
                            ->addActionLabel('Add Member')
                            ->reorderable(false)
                            ->defaultItems(1)
                            ->minItems(fn (Get $get) => max(Event::find($get('event_id'))?->min ?? 1, 1))
                            ->maxItems(fn (Get $get) => Event::find($get('event_id'))?->max)
                            // minItems() alone only validates on submit — this actually
                            // hides the delete button once at the minimum team size.
                            // super_admin/core-team can remove members regardless of min.
                            ->deletable(fn (Get $get, $state) => $this->isPrivileged()
                                || count($state ?? []) > max(Event::find($get('event_id'))?->min ?? 1, 1))
                            ->required(),
                    ])
                    ->using(function (array $data) {
                        $eventId = $data['event_id'];
                        $members = $data['members'];

                        $this->assertWithinMax($eventId, additionalCount: count($members));

                        $created = collect($members)->map(fn (array $member) => $this
                            ->getOwnerRecord()
                            ->bulkParticipants()
                            ->create(['event_id' => $eventId, ...$member])
                        );

                        $primary = $created->first(fn ($m) => filled($m->email));
                        $bulkRegistration = $this->getOwnerRecord();

                        if ($primary && $bulkRegistration->payment_status === 'paid') {
                            Mail::to($primary->email)->send(
                                new RegistrationConfirmationMail($this->makeTransientRegistration($bulkRegistration, $primary->event, $created))
                            );

                            Notification::make()
                                ->title("Team saved — confirmation emailed to {$primary->email}")
                                ->success()
                                ->send();
                        } elseif (! $primary) {
                            Notification::make()
                                ->title('Team saved — no email on the primary member, so no confirmation was sent.')
                                ->warning()
                                ->send();
                        } else {
                            Notification::make()
                                ->title('Team saved — bulk registration is not marked as paid, so no confirmation was sent.')
                                ->warning()
                                ->send();
                        }

                        return $created->first();
                    }),
            ])
            ->recordActions([
                EditAction::make()
                    ->label('Edit Email')
                    ->form([
                        TextInput::make('email')
                            ->label('Email Address')
                            ->email()
                            ->maxLength(255),
                    ])
                    ->using(function ($record, array $data) {
                        $record->update($data);

                        return $record;
                    }),
                DeleteAction::make(),
            ])
            ->toolbarActions([
                BulkActionGroup::make([
                    DeleteBulkAction::make(),
                ]),
            ]);
    }

    /**
     * Builds an in-memory (never persisted) Registration + Participant collection so
     * the existing individual/group RegistrationConfirmationMail template can be reused
     * as-is for a bulk-booked team, instead of maintaining a second mail template.
     */
    protected function makeTransientRegistration($bulkRegistration, Event $event, \Illuminate\Support\Collection $bulkParticipants): Registration
    {
        $primary = $bulkParticipants->first(fn ($m) => filled($m->email)) ?? $bulkParticipants->first();

        $registration = Registration::make([
            'registration_type' => $bulkParticipants->count() > 1 ? 'group' : 'individual',
            'team_name' => null,
            'college_name' => $bulkRegistration->college_name,
            'contact_email' => $primary->email,
            'contact_phone' => $primary->phone,
            'total_amount' => $bulkRegistration->amount,
            'payment_status' => 'paid',
            'razorpay_order_id' => $bulkRegistration->razorpay_order_id,
            'payment_id' => $bulkRegistration->payment_id,
        ]);
        $registration->display_id = $bulkRegistration->display_id;
        $registration->created_at = $bulkRegistration->created_at;
        $registration->setRelation('event', $event);

        $participants = $bulkParticipants->map(function ($bulkParticipant) {
            $participant = Participant::make([
                'name' => $bulkParticipant->name,
                'email' => $bulkParticipant->email,
                'phone' => $bulkParticipant->phone,
                'student_id' => $bulkParticipant->student_id,
            ]);
            $participant->display_id = $bulkParticipant->display_id;

            return $participant;
        });

        $registration->setRelation('participants', $participants);

        return $registration;
    }

    /**
     * super_admin/core-team get full, unrestricted access — add/remove participants
     * for any event at any time. event-coordinator and event-head stay scoped to
     * their assigned event(s) with the guided, auto-filled, one-team-per-event UX.
     */
    protected function isPrivileged(): bool
    {
        return Auth::user()?->hasAnyRole(['super_admin', 'core-team']) ?? false;
    }

    /**
     * Coordinators may only add/edit entries for their own assigned event(s);
     * admins/core-team see every active event.
     */
    protected function visibleEventOptions(bool $excludeUsedEvents = false)
    {
        return Event::query()
            ->where('is_active', true)
            ->when(
                Event::visibleEventIdsFor(Auth::user()) !== null,
                fn ($q) => $q->whereIn('id', Event::visibleEventIdsFor(Auth::user()))
            )
            ->when(
                $excludeUsedEvents,
                fn ($q) => $q->whereNotIn('id', $this->getOwnerRecord()->bulkParticipants()->pluck('event_id'))
            )
            ->pluck('name', 'id');
    }

    /**
     * The event_id to auto-select when exactly one event remains to add a team
     * for (the common case for a coordinator scoped to a single event) — null
     * when there's more than one option, so the field stays a real choice.
     */
    protected function soleRemainingEventId(): ?int
    {
        $options = $this->visibleEventOptions(excludeUsedEvents: true);

        return $options->count() === 1 ? (int) $options->keys()->first() : null;
    }

    protected function populateMembersForEvent(?int $eventId, Set $set): void
    {
        $event = $eventId ? Event::find($eventId) : null;
        $min = max($event?->min ?? 1, 1);

        $set('members', array_fill(0, $min, [
            'name' => '', 'email' => '', 'phone' => '', 'student_id' => '',
        ]));
    }

    protected function eventCapacityHint(?int $eventId, ?int $excludeId = null): ?string
    {
        if (! $eventId) {
            return null;
        }

        $event = Event::find($eventId);

        if (! $event || (! $event->min && ! $event->max)) {
            return null;
        }

        $count = $this->getOwnerRecord()->bulkParticipants()
            ->where('event_id', $eventId)
            ->when($excludeId, fn ($q) => $q->whereKeyNot($excludeId))
            ->count();

        return "This event requires {$event->min}–{$event->max} participants — {$count} already added for it.";
    }

    /**
     * Blocks adding/moving participant(s) into an event that would push it past
     * its max team size. Min isn't hard-enforced beyond the Repeater's own
     * minItems on create, since edits/deletes happen one row at a time.
     */
    protected function assertWithinMax(int $eventId, int $additionalCount = 1, ?int $excludeId = null): void
    {
        $event = Event::find($eventId);

        if (! $event || ! $event->max) {
            return;
        }

        $count = $this->getOwnerRecord()->bulkParticipants()
            ->where('event_id', $eventId)
            ->when($excludeId, fn ($q) => $q->whereKeyNot($excludeId))
            ->count();

        if ($count + $additionalCount > $event->max) {
            $remaining = max($event->max - $count, 0);

            Notification::make()
                ->title("{$event->name} allows a maximum of {$event->max} participants — only {$remaining} slot(s) remaining.")
                ->danger()
                ->send();

            throw new Halt();
        }
    }
}
