import { Inertia } from "@inertiajs/inertia"
import route from "ziggy-js"
import Grid from "@mui/material/Grid"
import ExpandMore from "@mui/icons-material/ExpandMore"
import Visibility from "@mui/icons-material/Visibility"
import Header from "@/components/Header"
import TemplateTabs from "../SalesTemplate/partials/TemplateTabs"
import Divider from "@mui/material/Divider"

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
              className="bg-primary rounded-lg px-6 py-2.5 text-main-bg font-medium hover:shadow-md"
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
              <div className="bg-main-bg rounded-xl py-3">
                <div className="flex items-center justify-between space-x-4 px-4 pb-3">
                  <div className="w-2/5 flex items-center justify-start space-x-4">
                    <div className="w-1 h-7 bg-success rounded-md"></div>
                    <div className="text-xl font-semibold truncate text-ellipsis">{props.active.name}</div>
                    <div className="text-lg text-gray-600">{props.active.start_date} - {props.active.end_date}</div>
                  </div>
                  <div className="w-3/5 flex items-center justify-end space-x-4">
                    <div className="w-60">
                      <button className="bg-blue-200 w-full px-6 py-2.5 rounded-lg text-blue-500 font-medium whitespace-nowrap flex items-center justify-center space-x-3 hover:shadow-md">
                        <Visibility className="w-5 h-5" />
                        <div>View Plan</div>
                      </button>
                    </div>
                    <div className="text-gray-400">
                      <ExpandMore fontSize="large" />
                    </div>
                  </div>
                </div>
                <Divider sx={{ borderColor: '#E4EBFD' }} />
                <div className="pt-3 pb-1 px-4">
                  <div className="flex items-center justify-start">
                    <div className="w-1/3 bg-blue-500 py-2 text-lg text-center text-white rounded-l-full relative z-30">
                      <div className="pl-4 truncate text-ellipsis">Sales Reps for review</div>
                    </div>
                    <div className="flex">
                      <div className="w-0 h-0 border-t-[22px] border-t-transparent border-b-[22px] border-b-transparent border-l-[22px] border-l-blue-500 z-20"></div>
                      <div className="w-0 h-0 border-t-[22px] border-t-transparent border-b-[22px] border-b-transparent border-l-[22px] border-l-white -ml-4 z-10"></div>
                    </div>
                    <div className="w-1/3 bg-teal-500 py-2 text-lg text-center text-white relative -ml-[21px]">
                      <div className="pl-4 truncate text-ellipsis">Sales Manager prepare for review</div>
                    </div>
                    <div className="flex">
                      <div className="w-0 h-0 border-t-[22px] border-t-transparent border-b-[22px] border-b-transparent border-l-[22px] border-l-teal-500 z-20"></div>
                      <div className="w-0 h-0 border-t-[22px] border-t-transparent border-b-[22px] border-b-transparent border-l-[22px] border-l-white -ml-4 z-10"></div>
                    </div>
                    <div className="w-1/3 bg-gray-200 py-2 text-lg text-center text-gray-500 relative rounded-r-full -ml-[21px]">
                      <div className="pl-4 truncate text-ellipsis">Submit performance assessment</div>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-start">
                    <div className="w-1/6">
                      <div className="text-lg">Target</div>
                      <div className="text-sm text-gray-400">Total Target</div>
                      <div className="text-lg">{'$000,000'}</div>
                    </div>
                    <div className="grow">
                      <div></div>
                      <div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Grid>
          </Grid>
        </div>
      </div>
    </>
  )
}

export default Index
