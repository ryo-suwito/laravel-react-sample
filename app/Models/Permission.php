<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Spatie\Permission\Models\Permission as SpatiePermission;

class Permission extends SpatiePermission
{
    use HasFactory;

    const LIST_USERS = 'list-users';

    const VIEW_USER = 'view-user';

    const CREATE_USER = 'create-user';

    const UPDATE_USER = 'update-user';

    const DELETE_USER = 'delete-user';

    const RESTORE_USER = 'restore-user';

    const FORCE_DELETE_USER = 'force-delete-user';

    const MANAGE_SALES_PLAN_TEMPLATE = 'manager-sales-plan-template';

    const APPROVE_ORG_PLANS = 'approve-org-plans';

    const APPROVE_TEAM_PLANS = 'approve-team-plans';

    const PUBLISH_SALES_PLAN = 'publish-sales-plan';

    const VIEW_ORG_SALES_PLAN = 'view-org-sales-plan';

    const VIEW_TEAM_SALES_PLAN = 'view-team-sales-plan';

    const VIEW_REP_SALES_PLAN = 'view-rep-sales-plan';

    const MANAGE_LABELS = 'manage-labels';

    const CREATE_BASELINE = 'create-baseline';

    const MANAGE_TENANT_ADMIN = 'manage-tenant-admin';
}
