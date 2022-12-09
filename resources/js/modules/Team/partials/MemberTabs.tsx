import ConfirmDeleteDialog from "@/components/ConfirmDeleteDialog"
import useConfirmDeletes from "@/hooks/useConfirmDeletes"
import { Inertia } from "@inertiajs/inertia"
import { Edit, Delete } from "@mui/icons-material"
import route from "ziggy-js"

interface Props {
  active: string,
  personal_info: any,
}
// NOTE: upon merge, follow version with overflow-x-auto for horizontal scrolling on smaller windows
const MemberTabs = (props: Props) => {
  const navigateToTeams = () => Inertia.visit(route('teams.index'))

  const {
    deleteOpen,
    isDeleting,
    recordToDelete: record,
    confirmDelete,
    cancelDelete,
    confirmedDelete,
  } = useConfirmDeletes({ routeName: 'teams.destroy', cbSuccess: navigateToTeams })

  return (
    <>
      <div className="flex overflow-hidden mb-6 -mx-4 mt-4">
        <div className="flex justify-between space-x-12 overflow-y-hidden overflow-x-auto w-full max-w-full px-[60px] border-b border-gray-200">
          <ul className="grow space-x-8 flex whitespace-nowrap">
            <li className="cursor-pointer">
              <a className={`flex text-xl font-semibold pt-3 pb-2.5 border-b-2 -mb-px ${props.active == 'overview' ? 'text-primary border-current' : 'text-gray-400 border-transparent hover:border-gray-400'}`}
                onClick={() => Inertia.visit(route('teams.show', props.personal_info.id))}
              >
                Overview
              </a>
            </li>
            <li className="cursor-pointer">
              <a className={`flex text-xl font-semibold pt-3 pb-2.5 border-b-2 -mb-px ${props.active == 'dashboard' ? 'text-primary border-current' : 'text-gray-400 border-transparent hover:border-gray-400'}`}
                onClick={() => Inertia.visit(route('teams.member.dashboard', props.personal_info.id))}
              >
                Dashboard
              </a>
            </li>
            <li className="cursor-pointer">
              <a className={`flex text-xl font-semibold pt-3 pb-2.5 border-b-2 -mb-px ${props.active == 'sales_plan' ? 'text-primary border-current' : 'text-gray-400 border-transparent hover:border-gray-400'}`}
                onClick={() => Inertia.visit(route('teams.member.sales_plan', props.personal_info.id))}
              >
                Sales Plan
              </a>
            </li>
            <li className="cursor-pointer">
              <a className={`flex text-xl font-semibold pt-3 pb-2.5 border-b-2 -mb-px ${props.active == 'performance' ? 'text-primary border-current' : 'text-gray-400 border-transparent hover:border-gray-400'}`}
                onClick={() => Inertia.visit(route('teams.member.performance', props.personal_info.id))}
              >
                Performance
              </a>
            </li>
            <li className="cursor-pointer">
              <a className={`flex text-xl font-semibold pt-3 pb-2.5 border-b-2 -mb-px ${props.active == 'team' ? 'text-primary border-current' : 'text-gray-400 border-transparent hover:border-gray-400'}`}
                onClick={() => Inertia.visit(route('teams.member.team', props.personal_info.id))}
              >
                Team
              </a>
            </li>
          </ul>
          <ul className="w-44 space-x-4 flex justify-center">
            <li className="cursor-pointer">
              <a className="flex items-center space-x-2 text-xl font-semibold pt-3 pb-2.5 pl-0 pr-2 border-b-2 -mb-px text-gray-400 border-transparent hover:text-primary"
                onClick={() => Inertia.visit(route('teams.edit', props.personal_info.id))}
              >
                <Edit className="text-xl mx-0 px-0" />
                <span>Edit</span>
              </a>
            </li>
            <li className="cursor-pointer">
              <a className="flex items-center space-x-2 text-xl font-semibold pt-3 pb-2.5 pl-0 pr-2 border-b-2 -mb-px text-gray-400 border-transparent hover:text-error"
                onClick={(e) => confirmDelete(e, props.personal_info)}
              >
                <Delete className="text-xl mx-0 px-0" />
                <span>Delete</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <ConfirmDeleteDialog
        role="confirm-delete-account"
        title={'Delete Account'}
        body={'Are you sure to delete ' + (record?.name ?? '') + '?'}
        deleteOpen={deleteOpen}
        isDeleting={isDeleting}
        cancelDelete={cancelDelete}
        confirmedDelete={confirmedDelete}
      />
    </>
  )
}

export default MemberTabs
