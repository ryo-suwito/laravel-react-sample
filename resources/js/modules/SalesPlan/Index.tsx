import Header from "@/components/Header"
import { Divider, Grid } from "@mui/material"
import { ArrowForwardIos, Edit, Visibility } from "@mui/icons-material"
import TemplateTabs from "../SalesTemplate/partials/TemplateTabs"
import { Inertia } from "@inertiajs/inertia"
import route from "ziggy-js"

const Index = (props) => {
  return (
    <>
      <Header
        title="Sales Plan"
      />
      <div className="w-full">
        <TemplateTabs active="plans" />
        <div className="px-8 py-6 bg-gray-100 min-h-[calc(100vh-150px)]">
          <div className="mb-6">
            <button
              className="bg-primary rounded-xl px-6 py-2.5 text-main-bg font-medium hover:shadow-md"
              onClick={() => Inertia.visit(route('plans.create'))}
            >
              New Sales Plan
            </button>
          </div>
          <Grid container spacing={1}>
            <Grid item md={12}>
              <div className="text-lg text-gray-400">Active</div>
            </Grid>
            <Grid item md={12}>
              <div className="flex items-center justify-between space-x-4 px-6 py-3 bg-main-bg rounded-xl">
                <div className="border-l-2 border-success pl-4 py-1 w-2/5 flex items-center justify-start space-x-4">
                  <div className="w-1/2 text-xl font-semibold truncate text-ellipsis">{props.active.name}</div>
                  <div className="text-lg text-gray-600">{props.active.review_cycle}</div>
                </div>
                <div className="w-3/5 flex items-center justify-end space-x-4">
                  <div className="w-64 text-error">
                    Next Review: {props.active.due_date}
                  </div>
                  <div className="w-60">
                    <button className="bg-blue-200 w-full px-6 py-2.5 rounded-xl text-blue-500 font-medium whitespace-nowrap flex items-center justify-center space-x-3 hover:shadow-md">
                      <Visibility className="w-5 h-5" />
                      <div>View Plan</div>
                    </button>
                  </div>
                  <div className="w-60">
                    <button className="bg-primary w-full px-6 py-2.5 rounded-xl text-main-bg font-medium whitespace-nowrap flex items-center justify-center space-x-3 hover:shadow-md">
                      <svg width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M14.5 21C13.1167 21 11.9377 20.5127 10.963 19.538C9.98767 18.5627 9.5 17.3833 9.5 16C9.5 14.6167 9.98767 13.4373 10.963 12.462C11.9377 11.4873 13.1167 11 14.5 11C15.8833 11 17.0627 11.4873 18.038 12.462C19.0127 13.4373 19.5 14.6167 19.5 16C19.5 17.3833 19.0127 18.5627 18.038 19.538C17.0627 20.5127 15.8833 21 14.5 21ZM16.175 18.375L16.875 17.675L15 15.8V13H14V16.2L16.175 18.375ZM2.5 20C1.95 20 1.479 19.8043 1.087 19.413C0.695667 19.021 0.5 18.55 0.5 18V4C0.5 3.45 0.695667 2.979 1.087 2.587C1.479 2.19567 1.95 2 2.5 2H6.675C6.85833 1.41667 7.21667 0.937333 7.75 0.562C8.28333 0.187333 8.86667 0 9.5 0C10.1667 0 10.7627 0.187333 11.288 0.562C11.8127 0.937333 12.1667 1.41667 12.35 2H16.5C17.05 2 17.521 2.19567 17.913 2.587C18.3043 2.979 18.5 3.45 18.5 4V10.25C18.2 10.0333 17.8833 9.85 17.55 9.7C17.2167 9.55 16.8667 9.41667 16.5 9.3V4H14.5V7H4.5V4H2.5V18H7.8C7.91667 18.3667 8.05 18.7167 8.2 19.05C8.35 19.3833 8.53333 19.7 8.75 20H2.5ZM9.5 4C9.78333 4 10.021 3.904 10.213 3.712C10.4043 3.52067 10.5 3.28333 10.5 3C10.5 2.71667 10.4043 2.479 10.213 2.287C10.021 2.09567 9.78333 2 9.5 2C9.21667 2 8.97933 2.09567 8.788 2.287C8.596 2.479 8.5 2.71667 8.5 3C8.5 3.28333 8.596 3.52067 8.788 3.712C8.97933 3.904 9.21667 4 9.5 4Z" fill="white"/>
                      </svg>
                      <div>Review Pending</div>
                    </button>
                  </div>
                  <div className="text-gray-400">
                    <ArrowForwardIos />
                  </div>
                </div>
              </div>
            </Grid>
          </Grid>

          <Divider className="my-6" />
          <Grid container spacing={1}>
            <Grid item md={12}>
              <div className="text-lg text-gray-400">Plans to be completed</div>
            </Grid>
            {props.to_be_completed.map(row => (<Grid key={row.id} item md={12}>
              <div className="flex items-center justify-between space-x-4 px-6 py-3 bg-main-bg rounded-xl">
                <div className="border-l-2 border-warning pl-4 py-1 w-2/5 flex items-center justify-start space-x-4">
                  <div className="w-1/2 text-xl font-semibold truncate text-ellipsis">{row.name}</div>
                  <div className="text-lg text-gray-600">{row.start_date} - {row.end_date}</div>
                </div>
                <div className="w-3/5 flex items-center justify-end space-x-4">
                  <div className="w-64 text-warning">
                    Due Date: {row.due_date}
                  </div>
                  <div className="w-60">

                  </div>
                  <div className="w-60">
                    <button className="bg-blue-200 w-full px-6 py-2.5 rounded-xl text-blue-500 font-medium whitespace-nowrap flex items-center justify-center space-x-3 hover:shadow-md">
                      <Edit className="w-5 h-5" />
                      <div>Fill and Assign</div>
                    </button>
                  </div>
                  <div className="text-gray-400">
                    <ArrowForwardIos />
                  </div>
                </div>
              </div>
            </Grid>))}
          </Grid>

          <Divider className="my-6" />
          <Grid container spacing={1}>
            <Grid item md={12}>
              <div className="text-lg text-gray-400">Historic Plan</div>
            </Grid>
            {props.historic_plans.map(row => (<Grid key={row.id} item md={12}>
              <div className="flex items-center justify-between space-x-4 px-6 py-3 bg-main-bg rounded-xl">
                <div className="border-l-2 border-gray-400 pl-4 py-1 w-2/5 flex items-center justify-start space-x-4">
                  <div className="w-1/2 text-xl font-semibold truncate text-ellipsis">{row.name}</div>
                  <div className="text-lg text-gray-600">Completed on: {row.completed_on}</div>
                </div>
                <div className="w-3/5 flex items-center justify-end space-x-4">
                  {/* <div className="w-64 text-warning">
                    Due Date: {row.due_date}
                  </div>
                  <div className="w-60">

                  </div> */}
                  <div className="w-60">
                    <button className="bg-blue-200 w-full px-6 py-2.5 rounded-xl text-blue-500 font-medium whitespace-nowrap flex items-center justify-center space-x-3 hover:shadow-md">
                      <Visibility className="w-5 h-5" />
                      <div>View Plan</div>
                    </button>
                  </div>
                  <div className="text-gray-400">
                    <ArrowForwardIos />
                  </div>
                </div>
              </div>
            </Grid>))}
          </Grid>
        </div>
      </div>
    </>
  )
}

export default Index
