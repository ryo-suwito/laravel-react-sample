import Header from "@/components/Header"
import { __ } from "@/locale"
import ChevronRight from "@mui/icons-material/ChevronRight"
import ExpandMore from "@mui/icons-material/ExpandMore"
import Visibility from "@mui/icons-material/Visibility"
import Grid from "@mui/material/Grid"
import { useState } from "react"
import TemplateTabs from "../SalesTemplate/partials/TemplateTabs"

const HistoricPlans = (props) => {
  const [toggled, setToggled] = useState<number[]>([])
  const toggle = (id: number) => {
    let _toggled = [...toggled]
    let index = _toggled.indexOf(id)
    if (index > -1) {
      _toggled.splice(index, 1)
    } else {
      _toggled.push(id)
    }
    setToggled(_toggled)
  }

  return (
    <>
      <Header
        title={__('sales_plan.historic_plan')}
      />
      <div className="w-full">
        <TemplateTabs active="historic" />
        <div className="px-8 py-6 bg-gray-100 min-h-[calc(100vh-150px)]">
          <Grid container spacing={1}>
            {props.historic_plans.map((plan) => (<Grid key={plan.id} item md={12}>
              <div className="bg-main-bg rounded-xl py-3">
                <div
                  className="flex items-center justify-between space-x-4 px-4 cursor-pointer select-none"
                  onClick={() => toggle(plan.id)}
                >
                  <div className="w-2/5 flex items-center justify-start space-x-4">
                    <div className="w-1 h-10 bg-gray-400 rounded-md"></div>
                    <div className="text-h3 font-semibold truncate text-ellipsis">{plan.name}</div>
                    <div className="text-gray-600">Completed on: {plan.completed_on}</div>
                  </div>
                  <div className="w-3/5 flex items-center justify-end space-x-4">
                    <div className="w-60">
                      <button className="bg-blue-200 w-full px-6 py-2.5 rounded-lg text-blue-500 font-medium whitespace-nowrap flex items-center justify-center space-x-3 hover:shadow-md">
                        <Visibility className="w-5 h-5" />
                        <div>{__('sales_plan.view_plan')}</div>
                      </button>
                    </div>
                    <div className="text-gray-400">
                      {toggled.indexOf(plan.id) > -1 ? <ExpandMore fontSize="large" /> : <ChevronRight fontSize="large" />}
                    </div>
                  </div>
                </div>

                {toggled.indexOf(plan.id) > -1 ? (<>
                  <hr className="mt-2 border-gray-200" />
                  <div className="pt-3 pb-1 px-4">
                    <div className="flex items-center justify-start">
                      {plan.steps.map((step, step_index) => (
                        <>
                          <div className={[
                            'w-1/3 py-[10px] text-h4 text-center relative',
                            step.completed ? `bg-${step.color}-500 text-white` : 'bg-gray-200 text-gray-500',
                            step_index == 0 ? 'rounded-l-full z-30' : '',
                            step_index == (plan.steps.length-1) ? 'rounded-r-full' : '',
                            step_index > 0 && step_index <= (plan.steps.length-1) ? '-ml-[21px]' : '',
                          ].join(' ')}>
                            <div className="pl-4 truncate text-ellipsis">{step.name}</div>
                          </div>
                          {step_index < (plan.steps.length-1) ? (<div className="flex">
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
                        <div className="text-h4">{plan.total_target}</div>
                      </div>
                      <div className="grow border-l border-l-gray-[#E4EBFD]  px-10">
                        <div className="flex py-4">
                          <div className="w-2/4 h-3 bg-blue-500 rounded-full border-2 border-white -ml-2 z-30"></div>
                          <div className="w-1/4 h-3 bg-pink-500 rounded-full border-2 border-white -ml-2 z-20"></div>
                          <div className="w-1/4 h-3 bg-sky-500 rounded-full border-2 border-white -ml-2 z-10"></div>
                        </div>
                        <div className="flex space-x-8">
                          {plan.primary_segments.map(row => (<div>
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
            </Grid>))}
          </Grid>
        </div>
      </div>
    </>
  )
}

export default HistoricPlans
