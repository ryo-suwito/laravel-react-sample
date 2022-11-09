import BarChart from "@/components/charts/BarChart"
import Header from "@/components/Header"
import { Chip, Grid } from "@mui/material"
import route from "ziggy-js"
import MemberTabs from "./partials/MemberTabs"

const MemberDashboard = (props) => {
  const activityPerformanceLabels = [
    'Performance review',
    'Sales huddle',
    'Join visit',
    'Team meeting',
  ]
  const activityPerformanceData = {
    labels: activityPerformanceLabels,
    datasets: [
      {
        label: '  Quantity',
        data: activityPerformanceLabels.map(() => globalThis._.random(1,50)),
        backgroundColor: '#ebb636',
      },
      {
        label: '  Quality',
        data: activityPerformanceLabels.map(() => globalThis._.random(1,50)),
        backgroundColor: '#94bfb5',
      },
    ],
  }

  const salesTargetLabels = [
    'Building',
    'Industry',
    'Automotive',
    'Shipping',
  ]
  const salesTargetData = {
    labels: salesTargetLabels,
    datasets: [
      {
        label: '  Satisfy',
        data: salesTargetLabels.map(() => globalThis._.random(1,50)),
        backgroundColor: '#ebb636',
      },
      {
        label: '  Grow',
        data: salesTargetLabels.map(() => globalThis._.random(1,50)),
        backgroundColor: '#b16160',
      },
      {
        label: '  Maintain',
        data: salesTargetLabels.map(() => globalThis._.random(1,50)),
        backgroundColor: '#57849c',
      },
    ],
  }

  const otherObjectivesLabels = [
    'Joan',
    'Michael',
    'Jan',
    'Tyree',
  ]
  const otherObjectivesData = {
    labels: otherObjectivesLabels,
    datasets: [
      {
        label: '  Completed',
        data: otherObjectivesLabels.map(() => globalThis._.random(1,50)),
        backgroundColor: '#57849c',
      },
      {
        label: '  Missed',
        data: otherObjectivesLabels.map(() => globalThis._.random(1,50)),
        backgroundColor: '#ebb636',
      },
    ],
  }

  return (
    <>
      <Header
        title={(
          <div className="flex items-center justify-start space-x-4">
            <div className="w-11 h-11 bg-gray-200 rounded-lg"></div>
            <div className="text-[31px] font-bold">{props.personal_info.name}</div>
            <div className="pl-2 pt-1">{props.personal_info.role}</div>
          </div>
        )}
        backUrl={route('teams.index')}
      />
      <div className="w-full overflow-hidden">
        <MemberTabs active="dashboard" personal_info={props.personal_info} />
        <div className="mx-11 mb-4">
          <Grid container spacing={3}>
            <Grid item md={3}>
              <div className="w-full bg-gray-100 rounded-2xl px-10 py-8 flex flex-col items-start justify-start space-y-1">
                <div className="text-3xl font-bold">12</div>
                <div className="text-lg">Team Members</div>
              </div>
            </Grid>
            <Grid item md={3}>
              <div className="w-full bg-gray-100 rounded-2xl px-10 py-8 flex flex-col items-start justify-start space-y-1">
                <div className="text-3xl font-bold">123</div>
                <div className="text-lg">Platform usage</div>
              </div>
            </Grid>
            <Grid item md={4}>
              <div className="w-full bg-gray-100 rounded-2xl px-10 py-8 flex flex-col items-start justify-start space-y-1">
                <div className="text-3xl font-bold">79%</div>
                <div className="text-lg">Sales Manager Activity Performed</div>
              </div>
            </Grid>
            <Grid item md={2}></Grid>
            <Grid item md={7}>
              <div className="min-h-[400px] bg-gray-100 rounded-3xl p-6 flex flex-col space-y-4">
                <div className="flex items-center justify-between space-x-4">
                  <div className="text-2xl font-semibold">Activity Performance</div>
                </div>
                <div className="w-full">
                  <BarChart
                    type="horizontal"
                    data={activityPerformanceData}
                  />
                </div>
              </div>
            </Grid>
            <Grid item md={5}>
              <div className="min-h-[400px] bg-gray-100 rounded-3xl p-6 flex flex-col space-y-6">
                <div className="flex items-center justify-between space-x-4">
                  <div className="text-2xl font-semibold">Sales Target</div>
                  <div className="text-xl">Total: $$$</div>
                </div>
                <div className="w-full">
                  <BarChart data={salesTargetData} />
                </div>
              </div>
            </Grid>
            <Grid item md={6}>
              <div className="min-h-[400px] bg-gray-100 rounded-3xl p-6 flex flex-col space-y-4">
                <div className="flex items-center justify-between space-x-4">
                  <div className="text-2xl font-semibold">Other Objectives</div>
                  <div>
                    <ul className="flex items-center rounded-xl bg-main-bg text-main-fg border border-gray-300 cursor-pointer">
                      <li className="text-center bg-secondary rounded-xl text-main-bg px-8 py-2">Competence</li>
                      <li className="text-center px-8 py-2">Energy</li>
                    </ul>
                  </div>
                </div>
                <div className="w-full">
                  <BarChart
                    type="horizontal"
                    data={otherObjectivesData}
                  />
                </div>
              </div>
            </Grid>
            <Grid item md={6}>
              <div className="min-h-[400px] bg-gray-100 rounded-3xl p-6 flex flex-col space-y-4">
                <div className="flex items-center justify-between space-x-4">
                  <div className="text-2xl font-semibold">Performance review</div>
                  <div>
                    <ul className="flex items-center rounded-xl bg-main-bg text-main-fg border border-gray-300 cursor-pointer">
                      <li className="text-center bg-secondary rounded-xl text-main-bg px-8 py-2">Results</li>
                      <li className="text-center px-8 py-2">Activity</li>
                      <li className="text-center px-8 py-2">Outstanding</li>
                    </ul>
                  </div>
                </div>
                <div className="w-full px-10 py-8 space-y-1">
                  <div className="bg-gray-300 rounded-xl px-4 py-2 text-center text-xl font-medium">Total Sales: $301</div>
                  <table className="table-fixed w-full rounded-xl border border-gray-200 overflow-hidden">
                    <thead>
                      <tr>
                        <th className="bg-gray-300 px-4 py-3">Segments</th>
                        <th className="bg-gray-300 p-4">Buildings</th>
                        <th className="bg-gray-300 p-4">Industry</th>
                        <th className="bg-gray-300 p-4">Automotive</th>
                        <th className="bg-gray-300 p-4">Shipping</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="bg-gray-300 px-6 py-4 border border-gray-200">Satisfy</td>
                        <td className="bg-main-bg text-center p-4 border border-gray-200">
                          <Chip label="$15" color="success" />
                        </td>
                        <td className="bg-main-bg text-center p-4 border border-gray-200">
                        <Chip label="$50" color="primary" />
                        </td>
                        <td className="bg-main-bg text-center p-4 border border-gray-200">
                          <Chip label="$37.5" color="success" />
                        </td>
                        <td className="bg-main-bg text-center p-4 border border-gray-200">
                          <Chip label="$75" color="success" />
                        </td>
                      </tr>
                      <tr>
                        <td className="bg-gray-300 px-6 py-4 border border-gray-200">Grow</td>
                        <td className="bg-main-bg text-center p-4 border border-gray-200">
                          <Chip label="$0" color="warning" />
                        </td>
                        <td className="bg-main-bg text-center p-4 border border-gray-200">
                        <Chip label="$25" color="primary" />
                        </td>
                        <td className="bg-main-bg text-center p-4 border border-gray-200">
                          <Chip label="$18.75" color="success" />
                        </td>
                        <td className="bg-main-bg text-center p-4 border border-gray-200">
                          <Chip label="$0" color="warning" />
                        </td>
                      </tr>
                      <tr>
                        <td className="bg-gray-300 px-6 py-4 border border-gray-200">New</td>
                        <td className="bg-main-bg text-center p-4 border border-gray-200">
                          <Chip label="$29" color="success" />
                        </td>
                        <td className="bg-main-bg text-center p-4 border border-gray-200">
                        <Chip label="$0" color="warning" />
                        </td>
                        <td className="bg-main-bg text-center p-4 border border-gray-200">
                          <Chip label="$0" color="warning" />
                        </td>
                        <td className="bg-main-bg text-center p-4 border border-gray-200">
                          <Chip label="$50" color="success" />
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </Grid>

            <Grid item md={8}>
              <table className="w-full border-separate border-spacing-0 bg-main-bg rounded-xl overflow-hidden text-left">
                <thead>
                  <tr>
                    <th className="bg-gray-200 px-4 py-3 text-xl border border-r-0 last:border-r border-gray-200 first:rounded-tl-xl last:rounded-tr-xl">To do list</th>
                    <th className="bg-gray-200 px-4 py-3 text-xl border border-r-0 last:border-r border-gray-200 first:rounded-tl-xl last:rounded-tr-xl">Activity</th>
                    <th className="bg-gray-200 px-4 py-3 text-xl border border-r-0 last:border-r border-gray-200 first:rounded-tl-xl last:rounded-tr-xl">with who</th>
                    <th className="bg-gray-200 px-4 py-3 text-xl border border-r-0 last:border-r border-gray-200 first:rounded-tl-xl last:rounded-tr-xl">Date</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="bg-main-bg px-4 py-3 border border-t-0 border-r-0 last:border-r border-gray-200">Late/missed activities</td>
                    <td className="bg-main-bg px-4 py-3 border border-t-0 border-r-0 last:border-r border-gray-200">Book Performance Review</td>
                    <td className="bg-main-bg px-4 py-3 border border-t-0 border-r-0 last:border-r border-gray-200">John</td>
                    <td className="bg-main-bg px-4 py-3 border border-t-0 border-r-0 last:border-r border-gray-200">28 May, 2022</td>
                  </tr>
                  <tr>
                    <td className="bg-main-bg px-4 py-3 border border-t-0 border-r-0 last:border-r border-gray-200">Late/missed activities</td>
                    <td className="bg-main-bg px-4 py-3 border border-t-0 border-r-0 last:border-r border-gray-200">Plan Team Meeting</td>
                    <td className="bg-main-bg px-4 py-3 border border-t-0 border-r-0 last:border-r border-gray-200">Team</td>
                    <td className="bg-main-bg px-4 py-3 border border-t-0 border-r-0 last:border-r border-gray-200">1 June, 2022</td>
                  </tr>
                  <tr>
                    <td className="bg-main-bg px-4 py-3 border border-t-0 border-r-0 last:border-r border-gray-200">Planned activities this week</td>
                    <td className="bg-main-bg px-4 py-3 border border-t-0 border-r-0 last:border-r border-gray-200">Team Meeting</td>
                    <td className="bg-main-bg px-4 py-3 border border-t-0 border-r-0 last:border-r border-gray-200">Team</td>
                    <td className="bg-main-bg px-4 py-3 border border-t-0 border-r-0 last:border-r border-gray-200">7 June, 2022</td>
                  </tr>
                  <tr>
                    <td className="bg-main-bg px-4 py-3 border border-t-0 border-r-0 last:border-r border-gray-200">Planned activities this week</td>
                    <td className="bg-main-bg px-4 py-3 border border-t-0 border-r-0 last:border-r border-gray-200">Joint Visit</td>
                    <td className="bg-main-bg px-4 py-3 border border-t-0 border-r-0 last:border-r border-gray-200">Lisa</td>
                    <td className="bg-main-bg px-4 py-3 border border-t-0 border-r-0 last:border-r border-gray-200">8 June, 2022</td>
                  </tr>
                  <tr>
                    <td className="bg-main-bg px-4 py-3 border border-t-0 border-r-0 last:border-r border-gray-200 first:rounded-bl-xl last:rounded-br-xl">Planned activities this week</td>
                    <td className="bg-main-bg px-4 py-3 border border-t-0 border-r-0 last:border-r border-gray-200 first:rounded-bl-xl last:rounded-br-xl">Joint Visit</td>
                    <td className="bg-main-bg px-4 py-3 border border-t-0 border-r-0 last:border-r border-gray-200 first:rounded-bl-xl last:rounded-br-xl">Mark</td>
                    <td className="bg-main-bg px-4 py-3 border border-t-0 border-r-0 last:border-r border-gray-200 first:rounded-bl-xl last:rounded-br-xl">9 June, 2022</td>
                  </tr>
                </tbody>
              </table>
            </Grid>
            <Grid item md={4}>
            <table className="w-full border-separate border-spacing-0 bg-main-bg rounded-xl overflow-hidden text-left">
                <thead>
                  <tr>
                    <th className="bg-gray-200 px-4 py-3 text-xl border border-r-0 last:border-r border-gray-200 first:rounded-tl-xl last:rounded-tr-xl">Who</th>
                    <th className="bg-gray-200 px-4 py-3 text-xl border border-r-0 last:border-r border-gray-200 first:rounded-tl-xl last:rounded-tr-xl">Status of Sales Plan</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="bg-main-bg px-4 py-3 border border-t-0 border-r-0 last:border-r border-gray-200">Sales Rep 1</td>
                    <td className="bg-main-bg px-4 py-3 border border-t-0 border-r-0 last:border-r border-gray-200">50% Complete</td>
                  </tr>
                  <tr>
                    <td className="bg-main-bg px-4 py-3 border border-t-0 border-r-0 last:border-r border-gray-200">Sales Rep 2</td>
                    <td className="bg-main-bg px-4 py-3 border border-t-0 border-r-0 last:border-r border-gray-200">Awaiting approval</td>
                  </tr>
                  <tr>
                    <td className="bg-main-bg px-4 py-3 border border-t-0 border-r-0 last:border-r border-gray-200">Sales Rep 3</td>
                    <td className="bg-main-bg px-4 py-3 border border-t-0 border-r-0 last:border-r border-gray-200">Awaiting approval</td>
                  </tr>
                  <tr>
                    <td className="bg-main-bg px-4 py-3 border border-t-0 border-r-0 last:border-r border-gray-200">Sales Rep 4</td>
                    <td className="bg-main-bg px-4 py-3 border border-t-0 border-r-0 last:border-r border-gray-200">50% Complete</td>
                  </tr>
                  <tr>
                    <td className="bg-main-bg px-4 py-3 border border-t-0 border-r-0 last:border-r border-gray-200 first:rounded-bl-xl last:rounded-br-xl">Sales Rep 5</td>
                    <td className="bg-main-bg px-4 py-3 border border-t-0 border-r-0 last:border-r border-gray-200 first:rounded-bl-xl last:rounded-br-xl">Approved</td>
                  </tr>
                </tbody>
              </table>
            </Grid>
          </Grid>
        </div>
      </div>
    </>
  )
}

export default MemberDashboard
