import Header from "@/components/Header"
import StaticTable from "@/components/StaticTable"
import DefaultLayout from "@/layouts/DefaultLayout"
import { Page } from "@inertiajs/inertia"
import { usePage } from "@inertiajs/inertia-react"
import { Grid } from "@mui/material"
import { Props } from "../TemplateAdd"

interface AddReviewProps {
  next: () => void,
  back: () => void,
}

const AddReview = (props: AddReviewProps) => {
  const addProps = usePage<Page<Props>>().props

  return (
    <DefaultLayout theme={addProps.theme}>
      <>
        <Header
          title={addProps.template?.name ?? 'Untitled'}
          cbBack={props.back}
          endHeader={(
            <div>
              <button className="ml-4 text-lg bg-primary text-main-bg py-2 px-6 rounded-lg hover:bg-primary hover:text-main-bg">Edit</button>
            </div>
          )}
        />
        <div className="ml-[90px]">Last Edited: {addProps.template?.updated_at ?? '-'}</div>
        <div className="mt-4 min-h-[calc(100vh-154px)] border-t border-gray-200 flex">
          <div className="mx-12 my-8">
            <Grid container spacing={3}>
              <Grid item lg={7} md={8} sm={10} xs={12}>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="text-xl font-medium">Targets</div>
                    <div className="text-lg">Total: $$$</div>
                  </div>
                  <StaticTable
                    columns={[
                      { field: 'id', header: '', fieldClassName: 'bg-gray-200 border-gray-200 font-medium', headerClassName: 'font-medium' },
                      { field: 'buildings', header: 'Buildings', fieldClassName: 'text-center', headerClassName: 'text-center font-medium' },
                      { field: 'industry', header: 'Industry', fieldClassName: 'text-center', headerClassName: 'text-center font-medium' },
                      { field: 'automotive', header: 'Automotive', fieldClassName: 'text-center', headerClassName: 'text-center font-medium' },
                      { field: 'shipping', header: 'Shipping', fieldClassName: 'text-center', headerClassName: 'text-center font-medium' },
                    ]}
                    data={[
                      { id: 'Satisfy', buildings: '$', industry: '$', automotive: '$', shipping: '$' },
                      { id: 'New', buildings: '$', industry: '$', automotive: '$', shipping: '$' },
                      { id: 'Grow', buildings: '$', industry: '$', automotive: '$', shipping: '$' },
                    ]}
                    borderType="line"
                  />
                </div>
              </Grid>
              <Grid item lg={7} md={8} sm={10} xs={12}>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="text-xl font-medium">Activity Objective</div>
                    <div className="text-lg">Total: %%</div>
                  </div>
                  <StaticTable
                    columns={[
                      { field: 'id', header: '', fieldClassName: 'bg-gray-200 border-gray-200 font-medium', headerClassName: 'font-medium' },
                      { field: 'buildings', header: 'Buildings', fieldClassName: 'text-center', headerClassName: 'text-center font-medium' },
                      { field: 'industry', header: 'Industry', fieldClassName: 'text-center', headerClassName: 'text-center font-medium' },
                      { field: 'automotive', header: 'Automotive', fieldClassName: 'text-center', headerClassName: 'text-center font-medium' },
                      { field: 'shipping', header: 'Shipping', fieldClassName: 'text-center', headerClassName: 'text-center font-medium' },
                    ]}
                    data={[
                      { id: 'Satisfy', buildings: '%', industry: '%', automotive: '%', shipping: '%' },
                      { id: 'New', buildings: '%', industry: '%', automotive: '%', shipping: '%' },
                      { id: 'Grow', buildings: '%', industry: '%', automotive: '%', shipping: '%' },
                    ]}
                    borderType="line"
                  />
                </div>
              </Grid>
              {addProps.template?.competence == 1 ? (<Grid item lg={7} md={8} sm={10} xs={12}>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="text-xl font-medium">Competence Objective</div>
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
              {addProps.template?.energy == 1 ? (<Grid item lg={7} md={8} sm={10} xs={12}>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="text-xl font-medium">Energy Objective</div>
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
              <Grid item md={12}>
                <div className="w-full flex items-center justify-start space-x-3">
                  <button
                    className="text-lg bg-primary text-main-bg py-3 px-6 rounded-lg hover:bg-primary hover:text-main-bg"
                    onClick={props.next}
                  >
                    Save Template
                  </button>
                </div>
              </Grid>
            </Grid>
          </div>
        </div>
      </>
    </DefaultLayout>
  )
}

export default AddReview
