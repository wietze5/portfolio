<?php

namespace App\Filament\Resources\Projects\Schemas;

use Filament\Forms\Components\TagsInput;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Forms\Components\FileUpload;
use Filament\Schemas\Components\Grid;
use Filament\Schemas\Schema;

class ProjectForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                Grid::make(2)->schema([
                    TextInput::make('title')
                        ->label('Titel')
                        ->required()
                        ->live(onBlur: true)
                        ->afterStateUpdated(fn ($state, callable $set) =>
                            $set('slug', \Str::slug($state))
                        ),
                    TextInput::make('slug')
                        ->required()
                        ->unique(ignoreRecord: true),
                ]),
                Textarea::make('description')
                    ->label('Omschrijving')
                    ->required()
                    ->rows(3)
                    ->columnSpanFull(),
                Grid::make(2)->schema([
                    TextInput::make('url')
                        ->label('Live URL')
                        ->url()
                        ->nullable(),
                    TextInput::make('github_url')
                        ->label('GitHub URL')
                        ->url()
                        ->nullable(),
                ]),
                TagsInput::make('tags')
                    ->label('Technologieën')
                    ->separator(',')
                    ->columnSpanFull(),
                FileUpload::make('image')
                    ->label('Afbeelding')
                    ->image()
                    ->nullable()
                    ->columnSpanFull(),
                Grid::make(2)->schema([
                    TextInput::make('order')
                        ->label('Volgorde')
                        ->numeric()
                        ->default(0),
                    Toggle::make('published')
                        ->label('Gepubliceerd')
                        ->default(true),
                ]),
            ]);
    }
}
