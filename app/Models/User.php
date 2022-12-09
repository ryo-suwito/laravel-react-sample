<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;

use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;
use Spatie\Permission\Traits\HasRoles;
use Staudenmeir\LaravelAdjacencyList\Eloquent\HasRecursiveRelationships;

class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable, HasRoles, HasRecursiveRelationships;

    /**
     * The attributes that aren't mass assignable.
     *
     * @var array
     */
    protected $guarded = [];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var array<int, string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * The accessors to append to the model's array form.
     *
     * @var array
     */
    protected $appends = ['name', 'role_name'];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'email_verified_at' => 'datetime',
        'last_seen' => 'datetime',
    ];

    public function name(): Attribute
    {
        return new Attribute(
            get: fn () => "{$this->first_name} {$this->last_name}"
        );
    }

    public function roleName(): Attribute
    {
        return new Attribute(
            get: fn () => $this->roles->sole(fn ($role) => in_array($role->name, [Role::SALES_DIRECTOR, Role::SALES_MANAGER, Role::SALES_REP, Role::STAFF]))->name
        );
    }

    public function lineManagerName(): Attribute
    {
        return new Attribute(
            get: fn () => $this->parent?->name
        );
    }

    public function isStaff(): Attribute
    {
        return new Attribute(
            get: fn () => $this->hasRole(Role::STAFF),
        );
    }
    
    public function isSalesDirector(): Attribute
    {
        return new Attribute(
            get: fn () => $this->hasRole(Role::SALES_DIRECTOR),
        );
    }

    public function isSalesManager(): Attribute
    {
        return new Attribute(
            get: fn () => $this->hasRole(Role::SALES_MANAGER),
        );
    }

    public function isSalesRep(): Attribute
    {
        return new Attribute(
            get: fn () => $this->hasRole(Role::SALES_REP),
        );
    }

    public function scopeSearch($query, $search)
    {
        if ($search) {
            return $query->where(
                fn ($query) => $query
                    ->where('first_name', 'like', '%' . $search . '%')
                    ->orWhere('last_name', 'like', '%' . $search . '%')
            );
        }
    }

    public function recentActivity()
    {
        return [
            'activity_type' => 'RACE Plan',
            'date' => '06/01/2021',
            'documents' => [
                'nora_smith_race_plan.pdf',
            ],
        ];
    }

    public function personalInfo()
    {
        return [
            'id' => $this->id,
            'first_name' => $this->first_name,
            'last_name' => $this->last_name,
            'name' => $this->name,
            'email' => $this->email,
            'role' => $this->role_name,
            'line_manager' => $this->line_manager_name ?? '',
            'status' => $this->status ? 'Active' : 'Suspend',
            'last_seen' => $this->last_seen ? now()->diffForHumans($this->last_seen) : '-',
            'about' => $this->about ?? '',
            'is_sales_director' => $this->is_sales_director,
            'is_sales_manager' => $this->is_sales_manager,
            'is_sales_rep' => $this->is_sales_rep,
        ];
    }

    public function Plan()
    {
        return $this->hasOneThrough(Plan::class, PlanUser::class, 'user_id', 'id');
    }

    public function objectives()
    {
        return $this->hasManyThrough(Objective::class, PlanUser::class);
    }
}
