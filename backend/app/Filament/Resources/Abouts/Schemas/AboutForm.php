<?php

namespace App\Filament\Resources\Abouts\Schemas;

use Filament\Forms\Components\Textarea;
use Filament\Schemas\Schema;

class AboutForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                Textarea::make('intro')
                    ->label('Intro (korte tekst)')
                    ->required()
                    ->rows(2)
                    ->columnSpanFull(),
                Textarea::make('body')
                    ->label('Over mij tekst')
                    ->required()
                    ->rows(6)
                    ->columnSpanFull(),
            ]);
    }
}
