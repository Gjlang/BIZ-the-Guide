<?php

namespace App\Filament\Resources\Partners\Schemas;

use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\Repeater;
use Filament\Forms\Components\TagsInput;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\Toggle;
use Filament\Schemas\Schema;

class PartnerForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                TextInput::make('name')
                    ->required(),
                FileUpload::make('logo')
                    ->image()
                    ->disk('public_root')
                    ->directory('uploads/partners')
                    ->maxSize(2048)
                    ->acceptedFileTypes(['image/png', 'image/jpeg', 'image/webp']),
                Textarea::make('description')
                    ->default(null)
                    ->columnSpanFull(),
                TextInput::make('website')
                    ->url()
                    ->default(null),
                // Partner page (/partners/{slug}). It appears once About or a service is filled in.
                TextInput::make('slug')
                    ->helperText('Web address of the partner page. Leave empty to make one from the name.')
                    ->unique(ignoreRecord: true),
                TextInput::make('tagline')
                    ->helperText('Short line under the name on the partner page.'),
                Textarea::make('about')
                    ->label('About (partner page)')
                    ->columnSpanFull(),
                Repeater::make('services')
                    ->schema([
                        TextInput::make('title')->required(),
                        Textarea::make('description'),
                        TagsInput::make('items')->label('List (optional)'),
                    ])
                    ->collapsible()
                    ->itemLabel(fn (array $state): ?string => $state['title'] ?? null)
                    ->columnSpanFull(),
                Textarea::make('address'),
                TextInput::make('phone')->tel(),
                TextInput::make('mobile')->tel(),
                TextInput::make('email')->email(),
                TextInput::make('hours')->label('Opening hours'),
                Toggle::make('is_sample')
                    ->required(),
            ]);
    }
}
