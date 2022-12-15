import { Inertia } from "@inertiajs/inertia"
import route from "ziggy-js"
import Grid from "@mui/material/Grid"
import ExpandMore from "@mui/icons-material/ExpandMore"
import Visibility from "@mui/icons-material/Visibility"
import Edit from "@mui/icons-material/Edit"
import Header from "@/components/Header"
import TemplateTabs from "../SalesTemplate/partials/TemplateTabs"
import { useState } from "react"
import { __ } from "@/locale"
import PrimaryButton from "@/components/PrimaryButton"
import { Permission } from "@/enums"

const Index = (props) => {
  const { auth_user } = props
  const [toggle, setToggle] = useState(false)
  return (
    <>
      <Header
        title={__('sales_plan.screen_title')}
      />
      <div className="w-full">
        {(auth_user.is_sd || auth_user.is_sm) ? <TemplateTabs active="plans" /> : undefined}

        <div className="px-8 py-6 bg-gray-100 min-h-[calc(100vh-150px)]">
          <div className="mb-2">
            {auth_user.can[Permission.PUBLISH_SALES_PLAN] ? (<div className="mb-4">
              <PrimaryButton
                title={__('sales_plan.new_sales_plan')}
                onClick={() => Inertia.visit(route('plans.create'))}
              />
            </div>) : undefined}
            {auth_user.is_sr ? <div className="text-h4 text-brand-dark-1 font-medium">{__('sales_plan.active_plan')}</div> : undefined}
          </div>
          <Grid container spacing={1}>
            <Grid item md={12}>
              <div className="bg-main-bg rounded-xl py-3">
                <div className="flex items-center justify-between space-x-4 px-4 cursor-pointer select-none" onClick={() => setToggle(!toggle)}>
                  <div className="w-2/5 flex items-center justify-start space-x-4">
                    <div className="w-1 h-10 bg-success rounded-md"></div>
                    <div className="text-h3 font-semibold truncate text-ellipsis">{props.active.name}</div>
                    <div className="text-gray-600">{props.active.start_date} - {props.active.end_date}</div>
                  </div>
                  <div className="w-3/5 flex items-center justify-end space-x-4">
                    {(auth_user.is_sd || auth_user.is_sm) ? ( // TODO-JOSEPH: need to review if need auth_user.can[Permission.VIEW_ORG_SALES_PLAN]
                      <div className="w-60">
                        <button className="bg-blue-200 w-full px-6 py-2.5 rounded-lg text-blue-500 font-medium whitespace-nowrap flex items-center justify-center space-x-3 hover:shadow-md">
                          <Visibility className="w-5 h-5" />
                          <div>{__('sales_plan.view_plan')}</div>
                        </button>
                      </div>
                    ) : undefined}
                    {auth_user.is_sr ? (
                      <div className="w-60">
                        <button className="bg-blue-200 w-full px-6 py-2.5 rounded-lg text-blue-500 font-medium whitespace-nowrap flex items-center justify-center space-x-3 hover:shadow-md">
                          <Edit className="w-5 h-5" />
                          <div>{__('sales_plan.fill_sales_plan')}</div>
                        </button>
                      </div>
                    ) : undefined}
                    <div className="text-gray-400">
                      <ExpandMore fontSize="large" />
                    </div>
                  </div>
                </div>
                {toggle ? (<>
                  <hr className="mt-2 border-gray-200" />
                  <div className="pt-3 pb-1 px-4">
                    <div className="flex items-center justify-start">
                      {props.active.steps.map((step, step_index) => (
                        <>
                          <div className={[
                            'w-1/3 py-[10px] text-h4 text-center relative',
                            step.completed ? `bg-${step.color}-500 text-white` : 'bg-gray-200 text-gray-500',
                            step_index == 0 ? 'rounded-l-full z-30' : '',
                            step_index == (props.active.steps.length-1) ? 'rounded-r-full' : '',
                            step_index > 0 && step_index <= (props.active.steps.length-1) ? '-ml-[21px]' : '',
                          ].join(' ')}>
                            <div className="pl-4 truncate text-ellipsis">{step.name}</div>
                          </div>
                          {step_index < (props.active.steps.length-1) ? (<div className="flex">
                            <div className={[
                              'w-0 h-0 border-t-[22px] border-t-transparent border-b-[22px] border-b-transparent border-l-[22px] z-20',
                              `border-l-${step.completed ? `${step.color}-500`  : 'gray-200'}`
                            ].join(' ')}></div>
                            <div className="w-0 h-0 border-t-[22px] border-t-transparent border-b-[22px] border-b-transparent border-l-[22px] border-l-white -ml-4 z-10"></div>
                          </div>) : undefined}
                        </>
                      ))}
                      {/* <div className="w-1/3 bg-blue-500 py-2 text-lg text-center text-white rounded-l-full relative z-30">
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
                      </div> */}
                    </div>

                    <div className="mt-4 flex items-stretch justify-start">
                      <div className="w-1/6 pt-2">
                        <div className="text-h4">Target</div>
                        <div className="text-caption text-gray-400">Total Target</div>
                        <div className="text-h4">{props.active.total_target}</div>
                      </div>
                      <div className="grow border-l border-l-gray-[#E4EBFD]  px-10">
                        <div className="flex py-4">
                          <div className="w-2/4 h-3 bg-blue-500 rounded-full border-2 border-white -ml-2 z-30"></div>
                          <div className="w-1/4 h-3 bg-pink-500 rounded-full border-2 border-white -ml-2 z-20"></div>
                          <div className="w-1/4 h-3 bg-sky-500 rounded-full border-2 border-white -ml-2 z-10"></div>
                        </div>
                        <div className="flex space-x-8">
                          {props.active.primary_segments.map((row, rIndex) => (<div key={rIndex}>
                            <div className="text-caption text-gray-400">{row.name}</div>
                            <div className="mt-1 flex items-center space-x-2">
                              <div className={`w-4 h-4 bg-${row.color}-500 rounded-full`}></div>
                              <div>{row.value}</div>
                            </div>
                          </div>))}
                        </div>
                      </div>
                    </div>
                  </div>
                  </>) : undefined}
              </div>
            </Grid>
          </Grid>
        </div>
      </div>
    </>
  )
}

export default Index
