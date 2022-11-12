<?php

namespace App\Enums;

enum SalesPlanUserStatus: string
{
    case INCOMPLETE = 'incomplete';

    case COMPLETED = 'completed';

    case REJECTED = 'rejected';

    case APPROVED = 'approved';

    case READY_FOR_REVIEW = 'ready-for-review';
}
