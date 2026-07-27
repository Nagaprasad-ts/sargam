<?php

namespace App\Filament\Clusters\BulkRegistrations\Resources\BulkRegistrations\Schemas;

use Filament\Infolists\Components\TextEntry;
use Filament\Schemas\Schema;
use Illuminate\Support\HtmlString;

class BulkRegistrationInfolist
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                TextEntry::make('college_name'),
                TextEntry::make('contact_person_name'),
                TextEntry::make('contact_email')
                    ->copyable(),
                TextEntry::make('contact_phone')
                    ->copyable(),
                TextEntry::make('amount')
                    ->money('INR'),
                TextEntry::make('payment_status')
                    ->formatStateUsing(function (string $state): HtmlString {
                        $colors = [
                            'paid' => ['#052e16', '#4ade80'],
                            'pending' => ['#451a03', '#fbbf24'],
                            'failed' => ['#450a0a', '#f87171'],
                        ];
                        [$bg, $text] = $colors[$state] ?? ['#1f2937', '#9ca3af'];

                        return new HtmlString(
                            '<div style="display:table;width:auto !important;max-width:max-content;padding:2px 10px;border-radius:6px;'
                            .'font-size:12px;font-weight:600;background-color:'.$bg.' !important;color:'.$text.' !important;">'
                            .e(ucfirst($state)).'</div>'
                        );
                    }),
                TextEntry::make('payment_id')
                    ->placeholder('—')
                    ->copyable(),
                TextEntry::make('email_resend_pending')
                    ->label('Confirmation Email')
                    ->badge()
                    ->formatStateUsing(fn (bool $state) => $state ? 'Resend Pending' : 'Sent')
                    ->color(fn (bool $state) => $state ? 'warning' : 'success'),
                TextEntry::make('created_at')
                    ->dateTime('d M Y, h:i A'),
            ]);
    }
}
