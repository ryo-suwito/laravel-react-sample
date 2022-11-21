<?php

namespace App\Policies;

use App\Models\Permission;
use App\Models\Role;
use App\Models\Template;
use App\Models\User;
use Illuminate\Auth\Access\HandlesAuthorization;

class TemplatePolicy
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
        return $user->can(Permission::MANAGE_TEMPLATE);
    }

    /**
     * Determine whether the user can view the model.
     *
     * @param  \App\Models\User  $user
     * @param  \App\Models\Template  $Template
     * @return \Illuminate\Auth\Access\Response|bool
     */
    public function view(User $user, Template $Template)
    {
        return $user->hasRole(Role::SALES_DIRECTOR) && $user->tenant_id === $Template->tenant_id;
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
     * @param  \App\Models\Template  $Template
     * @return \Illuminate\Auth\Access\Response|bool
     */
    public function update(User $user, Template $Template)
    {
        return $user->hasRole(Role::SALES_DIRECTOR) && $user->tenant_id === $Template->tenant_id;
    }

    /**
     * Determine whether the user can delete the model.
     *
     * @param  \App\Models\User  $user
     * @param  \App\Models\Template  $Template
     * @return \Illuminate\Auth\Access\Response|bool
     */
    public function delete(User $user, Template $Template)
    {
        return $user->hasRole(Role::SALES_DIRECTOR) && $user->tenant_id === $Template->tenant_id;
    }

    /**
     * Determine whether the user can restore the model.
     *
     * @param  \App\Models\User  $user
     * @param  \App\Models\Template  $Template
     * @return \Illuminate\Auth\Access\Response|bool
     */
    public function restore(User $user, Template $Template)
    {
        return false;
    }

    /**
     * Determine whether the user can permanently delete the model.
     *
     * @param  \App\Models\User  $user
     * @param  \App\Models\Template  $Template
     * @return \Illuminate\Auth\Access\Response|bool
     */
    public function forceDelete(User $user, Template $Template)
    {
        return false;
    }
}
