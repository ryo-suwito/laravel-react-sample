<?php

namespace Database\Seeders;

use App\Models\Permission;
use App\Models\Role;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class RoleAndPermissionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $permissionsByRole = [
            Role::STAFF => [
                // Permission::RESTORE_USER,
                // Permission::FORCE_DELETE_USER,
                // Permission::LIST_USERS,
                // Permission::VIEW_USER,
                // Permission::CREATE_USER,
                // Permission::UPDATE_USER,
                // Permission::DELETE_USER,
                // Permission::MANAGE_SALES_PLAN_TEMPLATE,
                // Permission::PUBLISH_SALES_PLAN,
                // Permission::VIEW_ORG_SALES_PLAN,
                // Permission::VIEW_TEAM_SALES_PLAN,
                // Permission::VIEW_REP_SALES_PLAN,
                // Permission::MANAGE_LABELS,
                // Permission::APPROVE_ORG_PLANS,
                // Permission::APPROVE_TEAM_PLANS,
                // Permission::CREATE_BASELINE,
                // Permission::MANAGE_TENANT_ADMIN,
            ],
            Role::TENANT_ADMIN => [
                Permission::RESTORE_USER,
                Permission::FORCE_DELETE_USER,
                Permission::LIST_USERS,
                Permission::VIEW_USER,
                Permission::CREATE_USER,
                Permission::UPDATE_USER,
                Permission::DELETE_USER,
                Permission::MANAGE_SALES_PLAN_TEMPLATE,
                Permission::PUBLISH_SALES_PLAN,
                Permission::VIEW_ORG_SALES_PLAN,
                Permission::VIEW_TEAM_SALES_PLAN,
                Permission::VIEW_REP_SALES_PLAN,
                Permission::MANAGE_LABELS,
            ],
            Role::SALES_DIRECTOR => [
                Permission::MANAGE_SALES_PLAN_TEMPLATE,
                Permission::LIST_USERS,
                Permission::VIEW_USER,
                Permission::CREATE_USER,
                Permission::UPDATE_USER,
                Permission::DELETE_USER,
                Permission::APPROVE_ORG_PLANS,
                Permission::PUBLISH_SALES_PLAN,
                Permission::CREATE_BASELINE,
                Permission::VIEW_ORG_SALES_PLAN,
                Permission::VIEW_TEAM_SALES_PLAN,
                Permission::VIEW_REP_SALES_PLAN,

            ],
            Role::SALES_MANAGER => [
                Permission::LIST_USERS,
                Permission::VIEW_USER,
                Permission::APPROVE_TEAM_PLANS,
                Permission::VIEW_TEAM_SALES_PLAN,
                Permission::VIEW_REP_SALES_PLAN,
            ],
            Role::SALES_REP => [
                Permission::VIEW_REP_SALES_PLAN,
            ],
            Role::CONSULTANT => [
                Permission::VIEW_ORG_SALES_PLAN,
                Permission::VIEW_TEAM_SALES_PLAN,
                Permission::VIEW_REP_SALES_PLAN,
            ],
        ];

        $insertPermissions = fn ($role) => collect($permissionsByRole[$role])
            ->map(function ($name) {
                try {
                    return DB::table('permissions')->insertGetId(['name' => $name, 'guard_name' => 'web']);
                } catch (\Throwable $th) {
                    return DB::table('permissions')->where(['name' => $name, 'guard_name' => 'web'])->value('id');
                }
            })
            ->toArray();

        $permissionIdsByRole = [
            Role::STAFF => $insertPermissions(Role::STAFF),
            Role::TENANT_ADMIN => $insertPermissions(Role::TENANT_ADMIN),
            Role::SALES_DIRECTOR => $insertPermissions(Role::SALES_DIRECTOR),
            Role::SALES_MANAGER => $insertPermissions(Role::SALES_MANAGER),
            Role::SALES_REP => $insertPermissions(Role::SALES_REP),
            Role::CONSULTANT => $insertPermissions(Role::CONSULTANT),
        ];

        foreach ($permissionIdsByRole as $role => $permissionIds) {
            $role = Role::create(['name' => $role]);
            DB::table('role_has_permissions')
                ->insert(
                    collect($permissionIds)->map(fn ($id) => [
                        'role_id' => $role->id,
                        'permission_id' => $id,
                    ])->toArray()
                );
        }
    }
}
