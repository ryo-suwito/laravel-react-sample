<?php

namespace App\Policies;

use App\Models\Permission;
use App\Models\Role;
use App\Models\Plan;
use App\Models\User;
use Illuminate\Auth\Access\HandlesAuthorization;

class PlanPolicy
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
        return true; // TODO: need to also allow SR to view sales plan list
        // return $user->can(Permission::PUBLISH_PLAN);
    }

    /**
     * Determine whether the user can view the model.
     *
     * @param  \App\Models\User  $user
     * @param  \App\Models\Plan  $Plan
     * @return \Illuminate\Auth\Access\Response|bool
     */
    public function view(User $user, Plan $Plan)
    {
        // any user can view a sales plan in the same tenant.
        return $user->tenant_id === $Plan->tenant_id;
    }

    /**
     * Determine whether the user can create models.
     *
     * @param  \App\Models\User  $user
     * @return \Illuminate\Auth\Access\Response|bool
     */
    public function create(User $user)
    {
        return $user->can(Permission::PUBLISH_PLAN);
    }

    /**
     * Determine whether the user can update the model.
     *
     * @param  \App\Models\User  $user
     * @param  \App\Models\Plan  $Plan
     * @return \Illuminate\Auth\Access\Response|bool
     */
    public function update(User $user, Plan $Plan)
    {
        return $user->can(Permission::PUBLISH_PLAN) && $user->tenant_id === $Plan->tenant_id;
    }

    /**
     * Determine whether the user can delete the model.
     *
     * @param  \App\Models\User  $user
     * @param  \App\Models\Plan  $Plan
     * @return \Illuminate\Auth\Access\Response|bool
     */
    public function delete(User $user, Plan $Plan)
    {
        return $user->can(Permission::PUBLISH_PLAN) && $user->tenant_id === $Plan->tenant_id;
    }

    /**
     * Determine whether the user can restore the model.
     *
     * @param  \App\Models\User  $user
     * @param  \App\Models\Plan  $Plan
     * @return \Illuminate\Auth\Access\Response|bool
     */
    public function restore(User $user, Plan $Plan)
    {
        return $user->hasRole(Role::STAFF);
    }

    /**
     * Determine whether the user can permanently delete the model.
     *
     * @param  \App\Models\User  $user
     * @param  \App\Models\Plan  $Plan
     * @return \Illuminate\Auth\Access\Response|bool
     */
    public function forceDelete(User $user, Plan $Plan)
    {
        return false;
    }
}
