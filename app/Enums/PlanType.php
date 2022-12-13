<?php

namespace App\Enums;

use App\Abilities\Selectable;

enum PlanType: string implements Selectable
{
    case BOTTOM_UP = 'bottom-up';

    case TOP_DOWN = 'top-down';

    public function label()
    {
        return match ($this) {
            PlanType::BOTTOM_UP => 'Bottom Up',
            PlanType::TOP_DOWN => 'Top Down',
        };
    }

    public static function getSelectOptions(): array
    {
        $options = [];
        foreach(PlanType::cases() as $case) {
            $options[] = [
                'label' => ucwords(str_replace('-', ' ', $case->value)),
                'value' => $case->value,
            ];
        }
        return $options;
    }
}
