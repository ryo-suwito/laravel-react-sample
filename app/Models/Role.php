<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Spatie\Permission\Models\Role as SpatieRole;

class Role extends SpatieRole
{
    use HasFactory;

    const SALES_DIRECTOR = 'Sales Director';

    const SALES_MANAGER = 'Sales Manager';

    const STAFF = 'Staff';

    const CONSULTANT = 'Consultant';

    const SALES_REP = 'Sales Representative';

    const TENANT_ADMIN = 'Tenant Admin';
}
