import Header from "@/components/Header"
import route from "ziggy-js"
import MemberTabs from "./partials/MemberTabs"

const MemberSalesPlan = (props) => {
  return (
    <>
      <Header
        title={(
          <div className="flex items-center justify-start space-x-4">
            <div className="w-11 h-11 bg-gray-200 rounded-lg"></div>
            <div className="text-[31px] font-bold">{props.personal_info.name}</div>
            <div className="pl-2 pt-1">{props.personal_info.role}</div>
          </div>
        )}
        backUrl={route('teams.index')}
      />
      <div className="w-full overflow-hidden">
        <MemberTabs active="sales_plan" personal_info={props.personal_info} />
      </div>
    </>
  )
}

export default MemberSalesPlan
