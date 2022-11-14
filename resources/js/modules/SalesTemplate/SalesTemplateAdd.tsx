import GuestLayout from "@/layouts/GuestLayout"
import { useState } from "react"
import AddIntro1 from "./partials/AddIntro1"
import AddIntro2 from "./partials/AddIntro2"
import AddReview from "./partials/AddReview"
import AddTemplateName from "./partials/AddStep0TemplateName"
import AddStep1SegmentationWizard from "./partials/AddStep1SegmentationWizard"
import AddStep2Competence from "./partials/AddStep2Competence"
import AddStep3Energy from "./partials/AddStep3Energy"
import AddSuccess from "./partials/AddSuccess"

const SalesTemplateAdd = () => {
  const [step, setStep] = useState('intro1')
  const steps = {
    intro1: <AddIntro1 next={() => setStep('intro2')} />,
    intro2: <AddIntro2 next={() => setStep('step0')} back={() => setStep('intro1')} />,
    step0: <AddTemplateName next={() => setStep('step1')} />,
    step1: <AddStep1SegmentationWizard next={() => setStep('step2')} back={() => setStep('step0')} />,
    step2: <AddStep2Competence next={() => setStep('step3')} back={() => setStep('step1')} />,
    step3: <AddStep3Energy next={() => setStep('review')} back={() => setStep('step2')} />,
    review: <AddReview next={() => setStep('success')} back={() => setStep('step3')} />,
    success: <AddSuccess />
  }

  return (
    <div className="transition duration-150 ease-in-out">
      {steps[step]}
    </div>
  )
}

SalesTemplateAdd.layout = page => <GuestLayout children={page} />

export default SalesTemplateAdd
