<?php

namespace App\Policies;

use App\Models\Member;
use App\Models\Permission;
use App\Models\Role;
use App\Models\User;
use Illuminate\Auth\Access\HandlesAuthorization;

class UserPolicy
{
    use HandlesAuthorization;

    /**
     * Perform pre-authorization checks.
     *
     * @param  \App\Models\User  $user
     * @param  string  $ability
     * @return void|bool
     */
    public function before(User $user, $ability)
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
        return $user->can(Permission::LIST_USERS);
    }

    /**
     * Determine whether the user can view the model.
     *
     * @param  \App\Models\User  $user
     * @param  \App\Models\Member  $member
     * @return \Illuminate\Auth\Access\Response|bool
     */
    public function view(User $user, User $member)
    {
        // Director view members of the same tenant.
        if ($user->hasRole(Role::SALES_DIRECTOR)) {
            return $user->tenant_id === $member->tenant_id;
        }
        // View members of the same tenant.
        elseif ($user->can(Permission::LIST_USERS)) {
            return $user->whereHas('descendants', function ($query) use ($member) {
                $query->where('id', $member->id);
            })->exists();
        }

        return false;
    }

    /**
     * Determine whether the user can create models.
     *
     * @param  \App\Models\User  $user
     * @return \Illuminate\Auth\Access\Response|bool
     */
    public function create(User $user)
    {
        return $user->can(Permission::CREATE_USER);
    }

    /**
     * Determine whether the user can update the model.
     *
     * @param  \App\Models\User  $user
     * @param  \App\Models\Member  $member
     * @return \Illuminate\Auth\Access\Response|bool
     */
    public function update(User $user, User $member)
    {
        // User can update member of the same tenant.
        return $user->can(Permission::UPDATE_USER) && $user->tenant_id === $member->tenant_id;
    }

    /**
     * Determine whether the user can delete the model.
     *
     * @param  \App\Models\User  $user
     * @param  \App\Models\Member  $member
     * @return \Illuminate\Auth\Access\Response|bool
     */
    public function delete(User $user, User $member)
    {
        return $user->can(Permission::DELETE_USER) && $user->tenant_id === $member->tenant_id;
    }

    /**
     * Determine whether the user can restore the model.
     *
     * @param  \App\Models\User  $user
     * @param  \App\Models\Member  $member
     * @return \Illuminate\Auth\Access\Response|bool
     */
    public function restore(User $user, User $member)
    {
        return $user->can(Permission::RESTORE_USER) && $user->tenant_id === $member->tenant_id;
    }

    /**
     * Determine whether the user can permanently delete the model.
     *
     * @param  \App\Models\User  $user
     * @param  \App\Models\Member  $member
     * @return \Illuminate\Auth\Access\Response|bool
     */
    public function forceDelete(User $user, User $member)
    {
        return $user->can(Permission::FORCE_DELETE_USER) && $user->tenant_id === $member->tenant_id;
    }
}
