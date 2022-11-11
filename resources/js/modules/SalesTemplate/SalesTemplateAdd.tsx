import GuestLayout from "@/layouts/GuestLayout"
import { useState } from "react"
import SalesTemplateAddIntro1 from "./partials/SalesTemplateAddIntro1"
import SalesTemplateAddIntro2 from "./partials/SalesTemplateAddIntro2"
import SalesTemplateAddTemplateName from "./partials/SalesTemplateAddStep0TemplateName"
import SalesTemplateAddStep1SegmentationWizard from "./partials/SalesTemplateAddStep1SegmentationWizard"

const SalesTemplateAdd = () => {
  const [step, setStep] = useState('intro1')
  const steps = {
    intro1: <SalesTemplateAddIntro1 next={() => setStep('intro2')} />,
    intro2: <SalesTemplateAddIntro2 next={() => setStep('step0')} back={() => setStep('intro1')} />,
    step0: <SalesTemplateAddTemplateName next={() => setStep('step1')} />,
    step1: <SalesTemplateAddStep1SegmentationWizard next={() => false} back={() => setStep('step0')} />
  }

  return (
    <div className="transition duration-150 ease-in-out">
      {steps[step]}
    </div>
  )
}

SalesTemplateAdd.layout = page => <GuestLayout children={page} />

export default SalesTemplateAdd
