import FormField from "@/components/FormField"
import { __ } from "@/locale"
import { Errors, Page } from "@inertiajs/inertia"
import { usePage } from "@inertiajs/inertia-react"
import FormControlLabel from "@mui/material/FormControlLabel"
import FormLabel from "@mui/material/FormLabel"
import Radio from "@mui/material/Radio"
import RadioGroup from "@mui/material/RadioGroup"
import Grid from "@mui/material/Grid"
import { Props } from "../SalesPlanAdd"

const AddStep1Configure = () => {
  const pageProps = usePage<Page<Props>>().props
  const errors: Errors = {}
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
                    value={'Sales Plan 2022'}
                    onChange={(_v) => false}
                    error={errors?.name ?? undefined}
                  />
                </Grid>
                <Grid item md={12}>
                  <FormField
                    label={__('sales_plan.completion_deadline')}
                    placeholder={__('sales_plan.completion_deadline')}
                    value={''}
                    onChange={(_v) => false}
                    error={errors?.name ?? undefined}
                  />
                </Grid>
                <Grid item md={6}>
                  <FormField
                    label={__('sales_plan.start_date')}
                    placeholder={__('sales_plan.start_date')}
                    value={''}
                    onChange={(_v) => false}
                    error={errors?.name ?? undefined}
                  />
                </Grid>
                <Grid item md={6}>
                  <FormField
                    label={__('sales_plan.end_date')}
                    placeholder={__('sales_plan.end_date')}
                    value={''}
                    onChange={(_v) => false}
                    error={errors?.name ?? undefined}
                  />
                </Grid>
                <Grid item md={12}>
                  <div className="flex flex-col space-y-2">
                    <FormLabel>{__('sales_plan.plan_type')}</FormLabel>
                    <RadioGroup row value={pageProps.data?.plan_type}>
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
                onClick={() => false}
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
