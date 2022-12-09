<?php

namespace App\Enums;

enum ReviewCycle: string
{
    case WEEKLY = 'weekly';

    case MONTHLY = 'monthly';

    case BI_MONTHLY = 'bi-monthly';

    case QUARTERLY = 'quarterly';

    case HALF_YEARLY = 'half-yearly';

    case ANNUALLY = 'annually';

    public function cycleCountPerYear(): int
    {
        return match ($this) {
            ReviewCycle::WEEKLY => 52,
            ReviewCycle::MONTHLY => 12,
            ReviewCycle::BI_MONTHLY => 6,
            ReviewCycle::QUARTERLY => 4,
            ReviewCycle::HALF_YEARLY => 2,
            ReviewCycle::ANNUALLY => 1
        };
    }
}
