<?php

namespace App\Filament\Resources\Skills\Schemas;

use Filament\Forms\Components\Select;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Schemas\Components\Grid;
use Filament\Schemas\Schema;

class SkillForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                TextInput::make('name')
                    ->label('Naam')
                    ->required(),
                Select::make('level')
                    ->label('Niveau')
                    ->required()
                    ->options([
                        'Expert'     => 'Expert',
                        'Gevorderd'  => 'Gevorderd',
                        'Middel'     => 'Middel',
                        'Lerende'    => 'Lerende',
                    ]),
                TextInput::make('order')
                    ->label('Volgorde')
                    ->numeric()
                    ->default(0),
                Toggle::make('published')
                    ->label('Gepubliceerd')
                    ->default(true),
            ]);
    }
}
