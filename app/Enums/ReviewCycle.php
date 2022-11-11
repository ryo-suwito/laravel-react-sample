<?php

namespace App\Enums;

class ReviewCycle
{
    const WEEKLY = 1;

    const MONTHLY = 2;

    const BI_MONTHLY = 3;

    const QUARTERLY = 4;

    const HALF_YEARLY = 5;

    const ANNUALLY = 6;

    public static function cycleCountPerYear($reviewCycleId)
    {
        return match ($reviewCycleId) {
            1 => 52,
            2 => 12,
            3 => 6,
            4 => 4,
            5 => 2,
            6 => 1
        };
    }
}
