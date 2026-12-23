<?php

namespace App\Filament\Resources\Companies\Schemas;

use Filament\Forms\Components\Select;
use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\Toggle;
use Filament\Schemas\Schema;

class CompanyForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                Select::make('user_id')
                    ->relationship('user', 'name')
                    ->required(),
                TextInput::make('name')
                    ->required(),
                TextInput::make('slug')
                    ->required(),
                TextInput::make('industry')
                    ->default(null),
                TextInput::make('city')
                    ->default(null),
                TextInput::make('country')
                    ->default(null),
                TextInput::make('tagline')
                    ->default(null),
                Textarea::make('about')
                    ->default(null)
                    ->columnSpanFull(),
                Textarea::make('history')
                    ->default(null)
                    ->columnSpanFull(),
                Textarea::make('ideas')
                    ->default(null)
                    ->columnSpanFull(),
                Textarea::make('activities')
                    ->default(null)
                    ->columnSpanFull(),
                TextInput::make('website')
                    ->url()
                    ->default(null),
                TextInput::make('contact_email')
                    ->email()
                    ->default(null),
                FileUpload::make('logo')
                    ->image()
                    ->disk('public_root')
                    ->directory('uploads/logos')
                    ->maxSize(2048)
                    ->acceptedFileTypes(['image/png', 'image/jpeg', 'image/webp']),
                Textarea::make('tags')
                    ->default(null)
                    ->columnSpanFull(),
                Toggle::make('is_verified')
                    ->required(),
                Toggle::make('is_sample')
                    ->required(),
            ]);
    }
}
