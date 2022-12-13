import GuestLayout from "@/layouts/GuestLayout"
import { SharedProps, SelectOption, TemplateData } from "@/types"
import AddStep0SelectTemplate from "./partials/AddStep0SelectTemplate"
import AddStep1Configure from "./partials/AddStep1Configure"

export interface Props extends SharedProps {
  step: string,
}

const SalesPlanAdd = (props) => {
  const steps = {
    step0: <AddStep0SelectTemplate />,
    step1: <AddStep1Configure />
  }
  return (
    <div className="transition duration-150 ease-in-out">
      {steps[props.step] ?? 'not found'}
    </div>
  )
}

SalesPlanAdd.layout = page => <GuestLayout children={page} />

export default SalesPlanAdd
