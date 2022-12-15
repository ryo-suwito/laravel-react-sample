import { ChangeEvent, useState } from "react"
import FormControlLabel from "@mui/material/FormControlLabel"
import RadioGroup from "@mui/material/RadioGroup"
import Radio from "@mui/material/Radio"
import Header from "@/components/Header"
import PrimaryButton from "@/components/PrimaryButton"
import SecondaryButton from "@/components/SecondaryButton"
import DefaultLayout from "@/layouts/DefaultLayout"
import { __ } from "@/locale"
import { SelectOption } from "@/types"
import { Inertia, Page } from "@inertiajs/inertia"
import { usePage } from "@inertiajs/inertia-react"
import route from "ziggy-js"
import { Props } from "../SalesPlanAdd"

interface PageProps extends Props {
  data: {
    id: number,
    review_cycle: string,
  },
  review_cycles: SelectOption[],
}

const AddStep2DetailPlanning = () => {
  const pageProps = usePage<Page<PageProps>>().props
  const { data, review_cycles } = pageProps

  const [reviewCycle, setReviewCycle] = useState(data.review_cycle ?? null);

  const handleBack = () => false

  return (
    <DefaultLayout theme={pageProps.theme}>
      <>
        <Header
          title={__('sales_plan.sales_plan_template_configuration')}
          cbBack={handleBack}
        />
        <div className="mt-8 border-t border-gray-200 flex">
          <div className="min-h-[calc(100vh-150px)] w-80 px-11 py-9">
            <ul className="space-y-4">
              <li className="flex items-center space-x-4">
                <div className="ml-[2px] w-5 h-5 bg-primary rounded-full"></div>
                <div className="pl-1 text-h3 text-brand-dark-1 font-normal">{__('sales_plan.configuration')}</div>
              </li>
              <li className="flex items-center space-x-4">
                <div className="w-[26px] h-[26px] border-4 border-primary rounded-full"></div>
                <div className="text-h3 text-primary font-medium">{__('sales_plan.detail_planning')}</div>
              </li>
            </ul>
          </div>
          <div className="min-h-[calc(100vh-150px)] grow border-l border-gray-200 grid grid-cols-1 place-content-between">
            <div>
              <div className="space-y-2 bg-white p-9">
                <div className="text-h3 text-primary uppercase">{__('sales_plan.step2')}</div>
                <div className="w-full rounded-xl bg-gray-400 p-12 text-h3 font-medium text-center">
                  {__('sales_plan.detail_planning_period_granularity')}
                </div>
                <div className="pt-4 text-h1 font-semibold leading-[47px]">{__('sales_plan.detail_planning_period')}</div>
                <div className="text-gray-400">{__('sales_plan.detail_planning_period_note')}</div>
              </div>
              <div className="min-h-[calc(100vh-490px)] p-9 pt-0 grid grid-cols-1 gap-8 place-content-between">
                <div>
                  <RadioGroup
                    value={reviewCycle}
                    onChange={(e: ChangeEvent<HTMLInputElement>) => setReviewCycle(e.target.value)}
                  >
                    {review_cycles.map(type => (
                      <FormControlLabel key={type.value}
                        value={type.value}
                        control={<Radio />}
                        label={type.label}
                      />
                    ))}
                  </RadioGroup>
                </div>
                <div className="flex space-x-4">
                  <SecondaryButton
                    title={__('general.back')}
                    onClick={() => Inertia.visit(route('plans.create.step1'))}
                  />
                  <PrimaryButton
                    title={__('sales_plan.save_and_review')}
                    onClick={() => Inertia.visit(route('plans.create.review', 1))}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </>
    </DefaultLayout>
  )
}

export default AddStep2DetailPlanning
