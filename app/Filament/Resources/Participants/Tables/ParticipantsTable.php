<?php

namespace App\Filament\Resources\Participants\Tables;

use App\Exports\ParticipantsExport;
use Filament\Actions\Action;
use Filament\Actions\BulkActionGroup;
use Filament\Actions\DeleteBulkAction;
use Filament\Actions\EditAction;
use Filament\Actions\ViewAction;
use Filament\Tables\Columns\IconColumn;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Table;
use Illuminate\Support\Facades\Auth;
use Maatwebsite\Excel\Facades\Excel;

class ParticipantsTable
{
    public static function configure(Table $table): Table
    {
        return $table
            ->columns([
                TextColumn::make('registration.display_id')
                    ->label('Reg ID')
                    ->sortable(),
                TextColumn::make('display_id')
                    ->label('Participant ID')
                    ->sortable()
                    ->searchable()
                    ->copyable(),
                TextColumn::make('name')
                    ->searchable()
                    ->sortable(),
                TextColumn::make('email')
                    ->searchable(),
                TextColumn::make('phone'),
                TextColumn::make('student_id')
                    ->label('USN')
                    ->searchable(),
                TextColumn::make('college_name')
                    ->label('College')
                    ->searchable(),
                IconColumn::make('is_primary')
                    ->label('Primary')
                    ->boolean(),
            ])
            ->filters([
                //
            ])
            ->recordActions([
                ViewAction::make(),
                // EditAction::make(),
            ])
            ->headerActions([
                Action::make('export_paid')
                    ->label('Export Paid')
                    ->icon('heroicon-o-arrow-down-tray')
                    ->color('success')
                    ->action(fn () => Excel::download(
                        new ParticipantsExport(true),
                        'participants-paid-'.now()->format('d-m-Y').'.xlsx'
                    )),

                Action::make('export_all')
                    ->label('Export All')
                    ->icon('heroicon-o-arrow-down-tray')
                    ->color('primary')
                    ->visible(fn () => Auth::user()?->hasRole('super_admin'))
                    ->action(fn () => Excel::download(
                        new ParticipantsExport(false),
                        'participants-all-'.now()->format('d-m-Y').'.xlsx'
                    )),
            ])
            ->toolbarActions([
                BulkActionGroup::make([
                    // DeleteBulkAction::make(),
                ]),
            ]);
    }
}
