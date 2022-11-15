import GuestLayout from "@/layouts/GuestLayout"
import { SharedProps } from "@/types"
import { Inertia } from "@inertiajs/inertia"
import AddIntro1 from "./partials/AddIntro1"
import AddIntro2 from "./partials/AddIntro2"
import AddReview from "./partials/AddReview"
import AddStep0TemplateName from "./partials/AddStep0TemplateName"
import AddStep1SegmentationWizard from "./partials/AddStep1SegmentationWizard"
import AddStep2Competence from "./partials/AddStep2Competence"
import AddStep3Energy from "./partials/AddStep3Energy"
import AddSuccess from "./partials/AddSuccess"

export interface Props extends SharedProps {
  step: string,
  next: string,
  back: string,
  template?: { id: number, name: string, competence: number, energy: number, updated_at: string }
}
const TemplateAdd = (props: Props) => {
  const handleNext = () => props.next ? Inertia.visit(props.next) : false
  const handleBack = () => props.back ? Inertia.visit(props.back) : false

  // Creation steps (wizard)
  const steps = {
    intro1: <AddIntro1 next={handleNext} />,
    intro2: <AddIntro2 next={handleNext} back={handleBack} />,
    step0: <AddStep0TemplateName />,
    step1: <AddStep1SegmentationWizard next={handleNext} back={handleBack} />,
    step2: <AddStep2Competence next={handleNext} back={handleBack} />,
    step3: <AddStep3Energy next={handleNext} back={handleBack} />,
    review: <AddReview next={handleNext} back={handleBack} />,
    success: <AddSuccess />
  }

  return (
    <div className="transition duration-150 ease-in-out">
      {steps[props.step] ?? 'not found'}
    </div>
  )
}

TemplateAdd.layout = page => <GuestLayout children={page} />

export default TemplateAdd
