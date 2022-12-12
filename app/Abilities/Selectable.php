<?php

namespace App\Abilities;

interface Selectable
{
    public static function getSelectOptions(): array;
}