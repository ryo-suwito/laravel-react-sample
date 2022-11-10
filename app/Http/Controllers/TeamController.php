<?php

namespace App\Http\Controllers;

use App\Exceptions\ApiException;
use App\Http\Resources\MemberResource;
use App\Models\Role;
use App\Models\User;
use Illuminate\Support\Facades\Request;

// NOTE: methods not final (for UI purpose only), can move to intended controller later
class TeamController extends Controller
{
    public function __construct()
    {
        $this->authorizeResource(User::class, 'member');
    }

    public function index()
    {
        if (Request::expectsJson()) {
            try {
                $user = auth()->user();
                $members = $user->descendants()
                    ->search(request()->get('query'))
                    ->orderBy('updated_at', 'desc')
                    ->paginate(request()->get('limit', config('smt.page_limit')));

                return MemberResource::collection($members);
            } catch (\Throwable $th) {
                report($th);
                throw new ApiException($th);
            }
        }

        try {
            $user = auth()->user();
            $data['has_members'] = $user->descendants()->exists();

            return inertia('Team/Index', $data);
        } catch (\Throwable $th) {
            report($th);
            abort(500);
        }
    }

    public function create()
    {
        try {
            $user = auth()->user();

            // Get Line Manager.
            // What is Line Manager?
            // Just get all children and self for now.
            // Not sure if needs to get all descendents
            $line_managers = $user->childrenAndSelf()->select('id', 'first_name', 'last_name')->get();

            $roles = Role::select('id', 'name')->whereIn('name', [Role::SALES_DIRECTOR, Role::SALES_MANAGER, Role::SALES_REP])->get();

            $is_edit = false;

            return inertia('Team/MemberAddEdit', compact('line_managers', 'roles', 'is_edit'));
        } catch (\Throwable $th) {
            report($th);
            abort(500);
        }
    }

    public function store()
    {
        $data = request()->validate([
            'about' => 'string',
            'role' => 'required|integer',
            'first_name' => 'required|string',
            'last_name' => 'required|string',
            'email' => 'bail|required|unique:App\Models\User,email|max:191',
            'line_manager' => 'required|integer',
        ]);

        try {
            $newUser = new User();
            $newUser->about = $data['about'];
            $newUser->first_name = $data['first_name'];
            $newUser->last_name = $data['last_name'];
            $newUser->email = $data['email'];
            $newUser->parent_id = $data['line_manager'];
            $newUser->status = 1;
            $newUser->save();
            $newUser->assignRole(Role::find($data['role']));

            return redirect()->route('teams.index')->with('message', 'Member added');
        } catch (\Throwable $th) {
            report($th);

            return back()->with('error', config('system-text.error'));
        }
    }

    public function show(User $member)
    {
        try {
            $personal_info = $member->personalInfo();
            $recent_activity = $member->recentActivity();

            // ! Joseph, i think those tabs show be in the same page.
            // ! If not, we need to split the controller and have the below,
            // ! methods on another controller. Maybe call it MemberController or UserController.
            // $dashboard = $member->dashboard();
            // $salesPlans = $member->salesPlans();
            // $performance = $member->performance();
            // $team = $member->team();

            return inertia('Team/MemberOverview', compact('personal_info', 'recent_activity'));
        } catch (\Throwable $th) {
            report($th);
            abort(500);
        }
    }

    public function memberDashboard(User $member)
    {
        try {
            $personal_info = $member->personalInfo();
            return inertia('Team/MemberDashboard', compact('personal_info'));
        } catch (\Throwable $th) {
            report($th);
            abort(500);
        }
    }

    public function memberSalesPlan(User $member)
    {
        try {
            $personal_info = $member->personalInfo();
            return inertia('Team/MemberSalesPlan', compact('personal_info'));
        } catch (\Throwable $th) {
            report($th);
            abort(500);
        }
    }

    public function memberPerformance(User $member)
    {
        try {
            $data = [];
            return inertia('Team/MemberPerformance', $data);
        } catch (\Throwable $th) {
            report($th);
            abort(500);
        }
    }

    public function memberTeam(User $member)
    {
        try {
            $data = [];
            return inertia('Team/MemberTeam', $data);
        } catch (\Throwable $th) {
            report($th);
            abort(500);
        }
    }

    public function edit(User $member)
    {
        try {
            $data = [];
            $user = auth()->user();

            // Get Line Manager.
            // What is Line Manager?
            // Just get all children and self for now.
            // Not sure if needs to get all descendents
            $line_managers = $user->childrenAndSelf()->select('id', 'first_name', 'last_name')->get();

            $roles = Role::select('id', 'name')->whereIn('name', ['Sales Director', 'Sales Manager', 'Sales Representative'])->get();

            $data = [
                'id' => $member->id,
                'first_name' => $member->first_name,
                'last_name' => $member->last_name,
                'email' => $member->email,
                'line_manager_id' => $member->parent_id,
                'role_id' => $member->roles->value('id'),
                'about' => $member->about,
            ];

            $is_edit = true;

            return inertia('Team/MemberAddEdit', compact('line_managers', 'roles', 'data', 'is_edit'));
        } catch (\Throwable $th) {
            report($th);
            abort(500);
        }
    }

    public function update(User $member)
    {
        $data = request()->validate([
            'about' => 'string',
            'first_name' => 'required|string',
            'last_name' => 'required|string',
            'email' => 'bail|required|unique:App\Models\User,email,'.$member->id.'|max:191',
            'line_manager' => 'required|integer',
        ]);

        try {
            $member->about = $data['about'];
            $member->first_name = $data['first_name'];
            $member->last_name = $data['last_name'];
            $member->email = $data['email'];
            $member->parent_id = $data['line_manager'];
            $member->status = 1;
            $member->save();

            return redirect()->route('teams.index')->with('message', 'Member updated');
        } catch (\Throwable $th) {
            report($th);

            return back()->with('error', config('system-text.error'));
        }
    }

    public function destroy(User $member)
    {
        try {
            $member->parent_id = null;
            $member->save();

            return redirect()->route('teams.index')->with('message', 'Member removed');
        } catch (\Throwable $th) {
            report($th);

            return back()->with('error', config('system-text.error'));
        }
    }
}
