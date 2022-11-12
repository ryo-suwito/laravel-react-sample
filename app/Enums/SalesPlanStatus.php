<?php

namespace App\Enums;

enum SalesPlanStatus: string
{
    case DRAFT = 'draft';

    case ACTIVE = 'active';

    case PUBLISH = 'publish';
}
