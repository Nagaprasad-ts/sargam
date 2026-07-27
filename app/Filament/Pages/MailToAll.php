<?php

namespace App\Filament\Pages;

use App\Mail\CustomBulkMail;
use App\Models\BulkParticipant;
use App\Models\BulkRegistration;
use App\Models\Registration;
use BackedEnum;
use Filament\Forms\Components\RichEditor;
use Filament\Forms\Components\TextInput;
use Filament\Notifications\Notification;
use Filament\Pages\Page;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Mail;

class MailToAll extends Page
{
    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedEnvelope;

    protected static string|\UnitEnum|null $navigationGroup = 'Registration Management';

    protected static ?string $navigationLabel = 'Mail to All';

    protected static ?string $title = 'Mail to All Registrants';

    protected string $view = 'filament.pages.mail-to-all';

    /**
     * @var array<string, mixed>|null
     */
    public ?array $data = [];

    public static function canAccess(): bool
    {
        return Auth::user()?->can('send-mail-to-all') ?? false;
    }

    public function mount(): void
    {
        $this->form->fill();
    }

    public function form(Schema $schema): Schema
    {
        return $schema
            ->components([
                TextInput::make('subject')
                    ->required()
                    ->maxLength(255),
                RichEditor::make('body')
                    ->required(),
            ])
            ->statePath('data');
    }

    public function submit(): void
    {
        $data = $this->form->getState();
        $emails = $this->recipientEmails();

        foreach ($emails as $email) {
            Mail::to($email)->send(new CustomBulkMail($data['subject'], $data['body']));
        }

        Notification::make()
            ->title("Email sent to {$emails->count()} recipient(s)")
            ->success()
            ->send();

        $this->form->fill();
    }

    public function getRecipientCount(): int
    {
        return $this->recipientEmails()->count();
    }

    protected function recipientEmails(): \Illuminate\Support\Collection
    {
        return collect()
            ->merge(Registration::query()->where('payment_status', 'paid')->pluck('contact_email'))
            ->merge($this->primaryBulkParticipantEmails())
            ->filter()
            ->unique();
    }

    /**
     * The primary (first-added) participant's email for each event a paid bulk
     * registration has a team for — same "1st participant added = primary" rule
     * used when auto-emailing on team save in BulkParticipantsRelationManager.
     */
    protected function primaryBulkParticipantEmails(): \Illuminate\Support\Collection
    {
        $primaryIds = BulkParticipant::query()
            ->whereIn('bulk_registration_id', BulkRegistration::query()->where('payment_status', 'paid')->pluck('display_id'))
            ->selectRaw('MIN(id) as id')
            ->groupBy('bulk_registration_id', 'event_id')
            ->pluck('id');

        return BulkParticipant::query()->whereIn('id', $primaryIds)->pluck('email');
    }
}
