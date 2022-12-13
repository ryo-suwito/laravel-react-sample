import { __ } from "@/locale"
import { Inertia } from "@inertiajs/inertia"
import route from "ziggy-js"

const AddStep2TemplateConfigure = () => {
  return (
    <>
      <div className="text-center">TODO Template Configure</div>
      <div className="text-center pt-10 space-x-4">
        <button className="px-6 py-2.5 bg-white rounded border border-primary" onClick={() => Inertia.visit(route('plans.create.step1'))}>
          {__('general.back')}
        </button>
        <button className="px-6 py-2.5 rounded bg-primary" onClick={() => Inertia.visit(route('plans.create.review', 1))}>
          {__('sales_plan.save_and_review')}
        </button>
      </div>
    </>
  )
}

export default AddStep2TemplateConfigure
