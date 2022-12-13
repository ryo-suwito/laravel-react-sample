import PrimaryButton from "@/components/PrimaryButton"
import { __ } from "@/locale"
import { Page } from "@inertiajs/inertia"
import { usePage } from "@inertiajs/inertia-react"
import { Props } from "../SalesPlanAdd"
import { Inertia } from "@inertiajs/inertia"
import route from "ziggy-js"
import Grid from "@mui/material/Grid"
import { FormLabel } from "@mui/material"

interface PageProps extends Props {
  plan: {
    id: number,
    name: string,
    status: string,
    due_date: string,
    start_date: string,
    end_date: string,
    plan_type_label: string,
  }
}

const AddSuccess = () => {
  const pageProps = usePage<Page<PageProps>>().props
  const { plan } = pageProps

  return (
    <div className="flex min-h-screen p-8 bg-gray-300">
      <div className="m-auto bg-white w-8/12 lg:w-9/12 md:w-11/12 sm:w-full xs:w-full h-[702px] shadow-xl rounded-3xl overflow-hidden">
        <div className="w-full h-full relative px-[37px] py-16">
          <div className="h-full flex flex-col align-center justify-center space-y-16">
            <div className="space-y-1">
              <div className="text-h1 font-semibold leading-[47px] text-center">{__('sales_plan.sales_plan_published_success', { name: plan.name })}</div>
            </div>
            <div className="mx-auto w-[40%]">
              <Grid container spacing={4}>
                <Grid item md={4}>
                  <FormLabel>{__('sales_plan.sales_plan_name')}</FormLabel>
                  <div className="text-h3 font-medium">{plan.name}</div>
                </Grid>
                <Grid item md={4}></Grid>
                <Grid item md={4}>
                  <FormLabel>{__('sales_plan.plan_type')}</FormLabel>
                  <div className="text-h3 font-medium">{plan.plan_type_label}</div>
                </Grid>

                <Grid item md={4}>
                  <FormLabel>{__('sales_plan.completion_deadline')}</FormLabel>
                  <div className="text-h3 font-medium">{plan.due_date}</div>
                </Grid>
                <Grid item md={4}>
                  <FormLabel>{__('sales_plan.start_date')}</FormLabel>
                  <div className="text-h3 font-medium">{plan.start_date}</div>
                </Grid>
                <Grid item md={4}>
                  <FormLabel>{__('sales_plan.end_date')}</FormLabel>
                  <div className="text-h3 font-medium">{plan.end_date}</div>
                </Grid>
              </Grid>
            </div>
            <div className="text-center">
              <PrimaryButton
                title={__('sales_plan.close')}
                onClick={() => Inertia.visit(route('plans.index'))}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AddSuccess
