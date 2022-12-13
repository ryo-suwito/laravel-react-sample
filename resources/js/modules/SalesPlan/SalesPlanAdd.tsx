import GuestLayout from "@/layouts/GuestLayout"
import { SharedProps } from "@/types"
import AddReview from "./partials/AddReview"
import AddStep0SelectTemplate from "./partials/AddStep0SelectTemplate"
import AddStep1Configure from "./partials/AddStep1Configure"
import AddStep2TemplateConfigure from "./partials/AddStep2TemplateConfigure"
import AddSuccess from "./partials/AddSuccess"

export interface Props extends SharedProps {
  step: string,
}

const SalesPlanAdd = (props) => {
  const steps = {
    step0: <AddStep0SelectTemplate />,
    step1: <AddStep1Configure />,
    step2: <AddStep2TemplateConfigure />,
    review: <AddReview />,
    success: <AddSuccess />
  }
  return (
    <div className="transition duration-150 ease-in-out">
      {steps[props.step] ?? 'not found'}
    </div>
  )
}

SalesPlanAdd.layout = page => <GuestLayout children={page} />

export default SalesPlanAdd
