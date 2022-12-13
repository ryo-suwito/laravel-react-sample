import FormField from "@/components/FormField"
import { __ } from "@/locale"
import { Errors, Inertia, Page } from "@inertiajs/inertia"
import { useForm, usePage } from "@inertiajs/inertia-react"
import FormControlLabel from "@mui/material/FormControlLabel"
import FormLabel from "@mui/material/FormLabel"
import Radio from "@mui/material/Radio"
import RadioGroup from "@mui/material/RadioGroup"
import Grid from "@mui/material/Grid"
import { Props } from "../SalesPlanAdd"
import { SelectOption } from "@/types"
import { useState } from "react"
import FormDatePicker from "@/components/FormDatePicker"
import route from "ziggy-js"

interface PageProps extends Props {
  plan_types: SelectOption[],
  data: {
    template_id: number,
    // review_cycle: string,
    name: string|null,
    plan_type: 'bottom-up'|'top-down',
    due_date: string|null,
    start_date: string|null,
    end_date: string|null,
    // status: 'draft'|'active'|'publish'
  },
}

const AddStep1Configure = () => {
  const pageProps = usePage<Page<PageProps>>().props
  const { data } = pageProps

  const [name, setName] = useState(data.name ?? '')
  const [planType, setPlanType] = useState(data.plan_type ?? '')
  const [dueDate, setDueDate] = useState(data.due_date ? new Date(data.due_date) : null) // completion deadline
  const [startDate, setStartDate] = useState(data.start_date ? new Date(data.start_date) : null)
  const [endDate, setEndDate] = useState(data.end_date ? new Date(data.end_date) : null)

  const form = useForm()
  const { processing, errors } = form

  return (
    <div className="flex min-h-screen p-8 bg-gray-300">
      <div className="m-auto bg-white w-8/12 lg:w-9/12 md:w-11/12 sm:w-full xs:w-full h-[702px] shadow-xl rounded-3xl overflow-hidden">
        <div className="w-full h-full relative px-[37px] py-16">
          <div className="space-y-10">
            <div className="space-y-1">
              <div className="text-h1 font-semibold leading-[47px] text-center">{__('sales_plan.sales_plan_configuration')}</div>
              <div className="text-center">{__('sales_plan.configure_salesplan_note')}</div>
            </div>
            <div className="mx-auto w-1/4">
              <Grid container spacing={1.5}>
                <Grid item md={12}>
                  <FormField
                    label={__('sales_plan.sales_plan_name')}
                    placeholder={__('sales_plan.sales_plan_name')}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    error={errors?.name ?? undefined}
                  />
                </Grid>
                <Grid item md={12}>
                  <FormDatePicker
                    label={__('sales_plan.completion_deadline')}
                    value={dueDate}
                    onChange={(e) => setDueDate(e)}
                    error={errors?.name ?? undefined}
                  />
                </Grid>
                <Grid item md={6}>
                  <FormDatePicker
                    label ={__('sales_plan.start_date')}
                    value={startDate}
                    onChange={(e) => setStartDate(e)}
                    error={errors?.name ?? undefined}
                  />
                </Grid>
                <Grid item md={6}>
                  <FormDatePicker
                    label ={__('sales_plan.end_date')}
                    value={endDate}
                    onChange={(e) => setEndDate(e)}
                    error={errors?.name ?? undefined}
                  />
                </Grid>
                <Grid item md={12}>
                  <div className="flex flex-col space-y-2">
                    <FormLabel>{__('sales_plan.plan_type')}</FormLabel>
                    <RadioGroup row value={pageProps.data.plan_type}>
                      {pageProps.plan_types?.map(type => (
                        <FormControlLabel key={type.value}
                          value={type.value}
                          disabled={type.value == 'top-down'}
                          control={<Radio />}
                          label={type.label}
                        />
                      ))}
                    </RadioGroup>
                  </div>
                </Grid>
              </Grid>
            </div>
            <div className="text-center pt-10">
              <button
                className="w-40 text-2xl bg-primary text-main-bg py-3 px-6 rounded-lg hover:bg-primary hover:text-main-bg disabled:opacity-50 disabled:cursor-disabled"
                onClick={() => Inertia.visit(route('plans.create.step2', 1))} // NOTE: still pure navigation, TODO: need to submit to create plan
              >
                {__('general.next')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AddStep1Configure
