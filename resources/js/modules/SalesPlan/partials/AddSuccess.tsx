import { __ } from "@/locale"
import { Inertia } from "@inertiajs/inertia"
import route from "ziggy-js"

const AddSuccess = () => {
  return (
    <>
      <div >Great, {'Sales Plan 2022'} is Published!</div>
      <button className="px-6 py-2.5 rounded bg-primary" onClick={() => Inertia.visit(route('plans.index'))}>{__('sales_plan.close')}</button>
    </>
  )
}

export default AddSuccess
