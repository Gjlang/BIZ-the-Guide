<?php

namespace App\Filament\Resources\Posts\Schemas;

use Filament\Forms\Components\DateTimePicker;
use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\Toggle;
use Filament\Schemas\Schema;

class PostForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                Select::make('company_id')
                    ->label('Company (optional)')
                    ->relationship('company', 'name')
                    ->searchable()
                    ->preload(),
                TextInput::make('category')
                    ->required()
                    ->default('News'),
                TextInput::make('title')
                    ->required(),
                TextInput::make('slug')
                    ->required()
                    ->unique(ignoreRecord: true),
                Textarea::make('excerpt')
                    ->default(null)
                    ->columnSpanFull(),
                FileUpload::make('cover')
                    ->label('Cover photo (optional)')
                    ->helperText('Landscape works best, at least 1600 px wide. JPG, PNG or WebP, up to 4 MB.')
                    ->image()
                    ->disk('public_root')
                    ->directory('uploads/covers')
                    ->maxSize(4096)
                    ->acceptedFileTypes(['image/png', 'image/jpeg', 'image/webp'])
                    ->columnSpanFull(),
                Textarea::make('body')
                    ->required()
                    ->columnSpanFull(),
                Select::make('status')
                    ->options(['draft' => 'Draft', 'published' => 'Published'])
                    ->required()
                    ->default('draft'),
                DateTimePicker::make('published_at'),
                Toggle::make('is_sample')
                    ->required(),
            ]);
    }
}
