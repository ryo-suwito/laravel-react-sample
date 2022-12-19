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
import { ChangeEvent, useEffect, useState } from "react"
import FormDatePicker from "@/components/FormDatePicker"
import route from "ziggy-js"
import PrimaryButton from "@/components/PrimaryButton"
import DefaultLayout from "@/layouts/DefaultLayout"
import Header from "@/components/Header"
import { toast } from "react-hot-toast"

interface PageProps extends Props {
  plan_types: SelectOption[],
  data: {
    id: number|null,
    template_id: number,
    name: string|null,
    plan_type: string,
    due_date: string|null,
    start_date: string|null,
    end_date: string|null,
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

  const [submit, setSubmit] = useState(false)
  const form = useForm()
  const { processing, errors } = form
  const handleSubmit = () => {
    const formData = {
      template: data.template_id,
      name: name,
      plan_type: planType,
      due_date: dueDate,
      start_date: startDate,
      end_date: endDate,
    }
    form.setData(formData)
    setSubmit(true)
  }
  const handleBack = () => Inertia.visit(route('plans.create'))

  useEffect(() => {
    if (!submit) {
      return
    }

    const onError = (_errors: Errors) => {
      if (_errors != null) {
        toast.error(__('text.review_validation_errors'))
      }
    }
    const onSuccess = (page) => {
      if (page.props?.flash?.message) {
        toast.success(page.props?.flash?.message)
      } else if (page.props?.flash?.error) {
        toast.error(page.props?.flash?.error)
      }
    }
    const options = {
      preserveScroll: true,
      onError: onError,
      onSuccess: onSuccess,
    }
    if (data.id != null) {
      form.put(route('plans.update', data.id ?? 0), options)
    } else {
      form.post(route('plans.store'), options)
    }
    setSubmit(false)
  }, [form, submit])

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
                <div className="w-[26px] h-[26px] border-4 border-primary rounded-full"></div>
                <div className="text-h3 text-primary font-medium">{__('sales_plan.configuration')}</div>
              </li>
              <li className="flex items-center space-x-4">
                <div className="ml-[2px] w-5 h-5 border-4 border-[#A5C3F0] rounded-full"></div>
                <div className="pl-1 text-h3 text-brand-grey-menu font-normal">{__('sales_plan.detail_planning')}</div>
              </li>
            </ul>
          </div>
          <div className="min-h-[calc(100vh-150px)] grow bg-[#F3F6FD] border-l border-gray-200 grid grid-cols-1 place-content-between">
            <div>
              <div className="space-y-1 bg-white border-b border-gray-200 p-9">
                <div className="text-h3 text-primary uppercase">{__('sales_plan.step1')}</div>
                <div className="text-h1 font-semibold leading-[47px]">{__('sales_plan.sales_plan_configuration')}</div>
                <div className="text-gray-600">{__('sales_plan.configure_salesplan_note')}</div>
              </div>
              <div className="w-full h-[620px] p-9 grid grid-cols-1 place-content-between">
                <div className="bg-white rounded-lg border-box-stroke-1 p-9">
                  <Grid container spacing={1.5} className="w-1/3">
                    <Grid item md={12}>
                      <FormField
                        label={__('sales_plan.sales_plan_name')}
                        placeholder={__('sales_plan.sales_plan_name')}
                        value={name}
                        onChange={setName}
                        error={errors?.name ?? undefined}
                      />
                    </Grid>
                    <Grid item md={12}>
                      <FormDatePicker
                        label={__('sales_plan.completion_deadline')}
                        value={dueDate}
                        onChange={setDueDate}
                        error={errors?.name ?? undefined}
                      />
                    </Grid>
                    <Grid item md={6}>
                      <FormDatePicker
                        label ={__('sales_plan.start_date')}
                        value={startDate}
                        onChange={setStartDate}
                        error={errors?.name ?? undefined}
                      />
                    </Grid>
                    <Grid item md={6}>
                      <FormDatePicker
                        label ={__('sales_plan.end_date')}
                        value={endDate}
                        onChange={setEndDate}
                        error={errors?.name ?? undefined}
                      />
                    </Grid>
                    <Grid item md={12}>
                      <div className="flex flex-col space-y-2">
                        <FormLabel>{__('sales_plan.plan_type')}</FormLabel>
                        <RadioGroup
                          row
                          value={planType}
                          onChange={(e: ChangeEvent<HTMLInputElement>) => setPlanType(e.target.value)}
                        >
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
                <div>
                  <PrimaryButton
                    title={__('general.next')}
                    disabled={processing}
                    onClick={handleSubmit}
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

export default AddStep1Configure
