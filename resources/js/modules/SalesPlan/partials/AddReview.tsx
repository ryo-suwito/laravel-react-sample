import { __ } from "@/locale"
import { Inertia } from "@inertiajs/inertia"
import route from "ziggy-js"

const AddReview = () => {
  return (
    <div className="text-center space-x-4">
      <button className="px-6 py-2.5 rounded bg-primary" onClick={() => Inertia.visit(route('plans.create.step2', 1))}>{__('sales_plan.publish_and_notify')}</button>
      <button className="px-6 py-2.5 rounded bg-white border border-primary" onClick={() => Inertia.visit(route('plans.create.success', 1))}>{__('sales_plan.save_as_draft')}</button>
    </div>
  )
}

export default AddReview
