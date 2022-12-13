import Header from "@/components/Header"
import StaticTable from "@/components/StaticTable"
import DefaultLayout from "@/layouts/DefaultLayout"
import { __ } from "@/locale"
import { Inertia, Page } from "@inertiajs/inertia"
import { usePage } from "@inertiajs/inertia-react"
import { Chip, Grid } from "@mui/material"
import route from "ziggy-js"
import { Props } from "../SalesPlanAdd"

type TemplateDetailed = {
  id: number,
  name: string,
  energy: 0|1,
  competence: 0|1,
  primary_segments: string[],
  secondary_segments: string[],
}

type PlanDetailed = {
  id: number,
  name: string,
  status: string,
  start_date: string,
  end_date: string,
  plan_type_label: string,
  status_label: string,
  template: TemplateDetailed
}

interface PageProps extends Props {
  plan: PlanDetailed
}

const AddReview = () => {
  const pageProps = usePage<Page<PageProps>>().props

  const { plan } = pageProps
  const { template } = plan
  const { primary_segments, secondary_segments } = template

  return (
    <DefaultLayout theme={pageProps.theme}>
      <>
        <Header
          title={plan.name ?? 'Untitled'}
          cbBack={() => false}
          endHeader={(
            <div className="flex items-center justify-start space-x-6">
              <div className="mt-3">{plan.plan_type_label}</div>
              <Chip label={plan.status_label} />
              <button className="ml-4 text-h4 bg-primary text-main-bg py-2 px-6 rounded-lg hover:bg-primary hover:text-main-bg">Edit</button>
              <button className="ml-4 text-h4 bg-primary text-main-bg py-2 px-6 rounded-lg hover:bg-primary hover:text-main-bg">Print</button>
            </div>
          )}
        />
        <div className="ml-[90px]">{__('sales_plan.effective_from')} {plan.start_date}</div>
        <div className="mt-4 min-h-[calc(100vh-154px)] border-t border-gray-200 flex">
          <div className="mx-12 my-8">
            <div className="h-full grid grid-cols-1 gap-4 place-content-between">
              <div className="space-y-2">
                <div className="text-h3 font-medium">{template.name}</div>
                <div className="pl-4">
                  <Grid container spacing={3}>
                    <Grid item lg={7} md={8} sm={10} xs={12}>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="text-h3 font-medium">Targets</div>
                          <div className="text-h4">Total: $$$</div>
                        </div>
                        <StaticTable
                          columns={[
                            { field: 'id', header: '', fieldClassName: 'bg-gray-200 border-gray-200 font-medium', headerClassName: 'font-medium' },
                            ...[...primary_segments.map((primary) => ({
                              field: primary,
                              header: primary,
                              fieldClassName: 'text-center',
                              headerClassName: 'text-center font-medium'
                            }))],
                          ]}
                          // sample data = [{ id: 'Secondary 1', 'Primary 1': '$', 'Primary 2': '$' }]
                          data={secondary_segments.map((secondary) => ({
                            id: secondary,
                            ...primary_segments
                              .reduce((ac, item) => ({ ...ac, [item]: '$' }), {})
                          }))}
                          borderType="line"
                        />
                      </div>
                    </Grid>
                    <Grid item lg={7} md={8} sm={10} xs={12}>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="text-h3 font-medium">Activity Objective</div>
                          <div className="text-h4">Total: %%</div>
                        </div>
                        <StaticTable
                          columns={[
                            { field: 'id', header: '', fieldClassName: 'bg-gray-200 border-gray-200 font-medium', headerClassName: 'font-medium' },
                            ...[...primary_segments.map((primary) => ({
                              field: primary,
                              header: primary,
                              fieldClassName: 'text-center',
                              headerClassName: 'text-center font-medium'
                            }))],
                          ]}
                          // sample data = [{ id: 'Secondary 1', 'Primary 1': '$', 'Primary 2': '$' }]
                          data={secondary_segments.map((secondary) => ({
                            id: secondary,
                            ...primary_segments
                              .reduce((ac, item) => ({ ...ac, [item]: '%' }), {})
                          }))}
                          borderType="line"
                        />
                      </div>
                    </Grid>
                    {template.competence == 1 ? (<Grid item lg={7} md={8} sm={10} xs={12}>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="text-h3 font-medium">Competence Objective</div>
                        </div>
                        <StaticTable
                          columns={[
                            { field: 'id', header: 'Competence Objective', headerClassName: 'font-medium' },
                            { field: 'action', header: 'Development Action', headerClassName: 'font-medium' },
                            { field: 'due_date', header: 'Due Date', headerClassName: 'font-medium' },
                          ]}
                          data={[
                            { id: 'Competence Objective here', action: 'Development action here', due_date: 'DD/MM/YYYY' },
                          ]}
                          borderType="line"
                        />
                      </div>
                    </Grid>) : undefined}
                    {template.energy == 1 ? (<Grid item lg={7} md={8} sm={10} xs={12}>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="text-h3 font-medium">Energy Objective</div>
                        </div>
                        <StaticTable
                          columns={[
                            { field: 'id', header: 'Energy Objective', headerClassName: 'font-medium' },
                            { field: 'action', header: 'Development Action', headerClassName: 'font-medium' },
                            { field: 'due_date', header: 'Due Date', headerClassName: 'font-medium' },
                          ]}
                          data={[
                            { id: 'Energy Objective here', action: 'Development action here', due_date: 'DD/MM/YYYY' },
                          ]}
                          borderType="line"
                        />
                      </div>
                    </Grid>) : undefined}
                  </Grid>
                </div>
              </div>
              <div className="mt-4 space-x-4">
                <button className="px-6 py-2.5 rounded bg-primary text-main-bg" onClick={() => Inertia.visit(route('plans.create.step2', 1))}>{__('sales_plan.publish_and_notify')}</button>
                <button className="px-6 py-2.5 rounded bg-main-bg border border-primary text-primary" onClick={() => Inertia.visit(route('plans.create.success', 1))}>{__('sales_plan.save_as_draft')}</button>
              </div>
            </div>
          </div>
        </div>
      </>
    </DefaultLayout>
  )
}

export default AddReview
