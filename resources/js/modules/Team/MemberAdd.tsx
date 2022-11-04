import Header from "@/components/Header"
import route from "ziggy-js"

const MemberAdd = (_props) => {
  return (
    <>
      <Header
        header={<div className="text-[31px] font-bold">{'Add Member'}</div>}
        backUrl={route('teams.index')}
      />
      Member Add
    </>
  )
}

export default MemberAdd
