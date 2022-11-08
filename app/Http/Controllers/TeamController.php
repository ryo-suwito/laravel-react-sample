<?php

namespace App\Http\Controllers;

use App\Exceptions\ApiException;
use App\Http\Resources\MemberResource;
use App\Models\Role;
use App\Models\User;
use Illuminate\Http\Request;

// NOTE: methods not final (for UI purpose only), can move to intended controller later
class TeamController extends Controller
{
    public function index()
    {
        try {
            $user = auth()->user();
            $data['has_members'] = $user->descendants()->exists();

            return inertia('Team/Index', $data);
        } catch (\Throwable $th) {
            report($th);
            abort(500);
        }
    }

    public function listing(Request $request)
    {
        try {
            $user = auth()->user();
            $members = $user->descendants()
                ->search($request->get('query'))
                ->orderBy('updated_at', 'desc')
                ->paginate($request->get('limit', config('smt.page_limit')));

            return MemberResource::collection($members);
        } catch (\Throwable $th) {
            report($th);
            throw new ApiException($th);
        }
    }

    public function addMember()
    {
        try {
            $user = auth()->user();

            // Get Line Manager.
            // What is Line Manager?
            // Just get all children and self for now.
            // Not sure if needs to get all descendents
            $lineManagers = $user->childrenAndSelf()->select('id', 'first_name', 'last_name')->get();

            // TODO: need to avoid ID. It's not fixed.
            $roles = Role::select('id', 'name')->find([5, 6]);
            // $roles = Role::select('id', 'name')->whereIn('name', ['Sales Manager','Sales Representative']);

            return inertia('Team/MemberAdd', compact('lineManagers', 'roles'));
        } catch (\Throwable $th) {
            report($th);
            abort(500);
        }
    }

    public function saveMember()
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

    public function memberOverview(User $member)
    {
        try {
            $personal_info = $member->personalInfo();
            $recent_activity = $member->recentActivity();

            return inertia('Team/MemberOverview', compact('personal_info', 'recent_activity'));
        } catch (\Throwable $th) {
            report($th);
            abort(500);
        }
    }

    public function memberDashboard(User $member)
    {
        try {
            $data = [];
            return inertia('Team/MemberDashboard', $data);
        } catch (\Throwable $th) {
            report($th);
            abort(500);
        }
    }

    public function memberSalesPlan(User $member)
    {
        try {
            $data = [];
            return inertia('Team/MemberSalesPlan', $data);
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

    public function editMember(User $member)
    {
        try {
            $data = [];
            return inertia('Team/MditMember', $data);
        } catch (\Throwable $th) {
            report($th);
            abort(500);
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
