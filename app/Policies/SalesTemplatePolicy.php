<?php

namespace App\Policies;

use App\Models\Permission;
use App\Models\Role;
use App\Models\SalesTemplate;
use App\Models\User;
use Illuminate\Auth\Access\HandlesAuthorization;

class SalesTemplatePolicy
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
        return $user->can(Permission::MANAGE_SALES_TEMPLATE);
    }

    /**
     * Determine whether the user can view the model.
     *
     * @param  \App\Models\User  $user
     * @param  \App\Models\SalesTemplate  $SalesTemplate
     * @return \Illuminate\Auth\Access\Response|bool
     */
    public function view(User $user, SalesTemplate $SalesTemplate)
    {
        return $user->hasRole(Role::SALES_DIRECTOR) && $user->tenant_id === $SalesTemplate->tenant_id;
    }

    /**
     * Determine whether the user can create models.
     *
     * @param  \App\Models\User  $user
     * @return \Illuminate\Auth\Access\Response|bool
     */
    public function create(User $user)
    {
        return $user->hasRole(Role::SALES_DIRECTOR);
    }

    /**
     * Determine whether the user can update the model.
     *
     * @param  \App\Models\User  $user
     * @param  \App\Models\SalesTemplate  $SalesTemplate
     * @return \Illuminate\Auth\Access\Response|bool
     */
    public function update(User $user, SalesTemplate $SalesTemplate)
    {
        return $user->hasRole(Role::SALES_DIRECTOR) && $user->tenant_id === $SalesTemplate->tenant_id;
    }

    /**
     * Determine whether the user can delete the model.
     *
     * @param  \App\Models\User  $user
     * @param  \App\Models\SalesTemplate  $SalesTemplate
     * @return \Illuminate\Auth\Access\Response|bool
     */
    public function delete(User $user, SalesTemplate $SalesTemplate)
    {
        return $user->hasRole(Role::SALES_DIRECTOR) && $user->tenant_id === $SalesTemplate->tenant_id;
    }

    /**
     * Determine whether the user can restore the model.
     *
     * @param  \App\Models\User  $user
     * @param  \App\Models\SalesTemplate  $SalesTemplate
     * @return \Illuminate\Auth\Access\Response|bool
     */
    public function restore(User $user, SalesTemplate $SalesTemplate)
    {
        return false;
    }

    /**
     * Determine whether the user can permanently delete the model.
     *
     * @param  \App\Models\User  $user
     * @param  \App\Models\SalesTemplate  $SalesTemplate
     * @return \Illuminate\Auth\Access\Response|bool
     */
    public function forceDelete(User $user, SalesTemplate $SalesTemplate)
    {
        return false;
    }
}
