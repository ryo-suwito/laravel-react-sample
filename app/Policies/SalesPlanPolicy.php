<?php

namespace App\Policies;

use App\Models\Permission;
use App\Models\Role;
use App\Models\SalesPlan;
use App\Models\User;
use Illuminate\Auth\Access\HandlesAuthorization;

class SalesPlanPolicy
{
    use HandlesAuthorization;

    public function before(User $user)
    {
        if ($user->hasRole(Role::STAFF)) {
            return true;
        }
    }

    /**
     * Determine whether the user can view any models.
     *
     * @param  \App\Models\User  $user
     * @return \Illuminate\Auth\Access\Response|bool
     */
    public function viewAny(User $user)
    {
        return $user->can(Permission::PUBLISH_SALES_PLAN);
    }

    /**
     * Determine whether the user can view the model.
     *
     * @param  \App\Models\User  $user
     * @param  \App\Models\SalesPlan  $salesPlan
     * @return \Illuminate\Auth\Access\Response|bool
     */
    public function view(User $user, SalesPlan $salesPlan)
    {
        // any user can view a sales plan in the same tenant.
        return $user->tenant_id === $salesPlan->tenant_id;
    }

    /**
     * Determine whether the user can create models.
     *
     * @param  \App\Models\User  $user
     * @return \Illuminate\Auth\Access\Response|bool
     */
    public function create(User $user)
    {
        return $user->can(Permission::PUBLISH_SALES_PLAN);
    }

    /**
     * Determine whether the user can update the model.
     *
     * @param  \App\Models\User  $user
     * @param  \App\Models\SalesPlan  $salesPlan
     * @return \Illuminate\Auth\Access\Response|bool
     */
    public function update(User $user, SalesPlan $salesPlan)
    {
        return $user->can(Permission::PUBLISH_SALES_PLAN) && $user->tenant_id === $salesPlan->tenant_id;
    }

    /**
     * Determine whether the user can delete the model.
     *
     * @param  \App\Models\User  $user
     * @param  \App\Models\SalesPlan  $salesPlan
     * @return \Illuminate\Auth\Access\Response|bool
     */
    public function delete(User $user, SalesPlan $salesPlan)
    {
        return $user->can(Permission::PUBLISH_SALES_PLAN) && $user->tenant_id === $salesPlan->tenant_id;
    }

    /**
     * Determine whether the user can restore the model.
     *
     * @param  \App\Models\User  $user
     * @param  \App\Models\SalesPlan  $salesPlan
     * @return \Illuminate\Auth\Access\Response|bool
     */
    public function restore(User $user, SalesPlan $salesPlan)
    {
        return $user->hasRole(Role::STAFF);
    }

    /**
     * Determine whether the user can permanently delete the model.
     *
     * @param  \App\Models\User  $user
     * @param  \App\Models\SalesPlan  $salesPlan
     * @return \Illuminate\Auth\Access\Response|bool
     */
    public function forceDelete(User $user, SalesPlan $salesPlan)
    {
        return false;
    }
}
