<?php

namespace App\Enums;

use App\Abilities\Selectable;

enum ReviewCycle: string implements Selectable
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

    public static function getSelectOptions(): array
    {
        $options = [];
        foreach(ReviewCycle::cases() as $case) {
            $options[] = [
                'label' => ucwords($case->value, '-'),
                'value' => $case->value,
            ];
        }
        return $options;
    }
}
