import PrimaryButton from "@/components/PrimaryButton"
import SecondaryButton from "@/components/SecondaryButton"
import { __ } from "@/locale"
import { Inertia } from "@inertiajs/inertia"
import route from "ziggy-js"

const AddStep2TemplateConfigure = () => {
  return (
    <>
      <div className="text-center">TODO Template Configure</div>
      <div className="text-center pt-10 space-x-4">
        <SecondaryButton
          title={__('general.back')}
          onClick={() => Inertia.visit(route('plans.create.step1'))}
        />
        <PrimaryButton
          title={__('sales_plan.save_and_review')}
          onClick={() => Inertia.visit(route('plans.create.review', 1))}
        />
      </div>
    </>
  )
}

export default AddStep2TemplateConfigure
