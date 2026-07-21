<x-filament-panels::page>
    <style>
        .fi-fo-rich-editor-content {
            min-height: 24rem;
        }
    </style>

    <div class="fi-in-text text-sm text-gray-500 dark:text-gray-400">
        This will send to <span class="font-semibold text-gray-950 dark:text-white">{{ $this->getRecipientCount() }}</span> recipient(s).
    </div>

    <form wire:submit="submit" class="mt-4">
        {{ $this->form }}

        <div style="margin-top: 2.5rem;">
            <x-filament::button type="submit">
                Send Email
            </x-filament::button>
        </div>
    </form>
</x-filament-panels::page>
