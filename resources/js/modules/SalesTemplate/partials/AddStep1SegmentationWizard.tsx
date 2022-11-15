import Header from "@/components/Header"
import DefaultLayout from "@/layouts/DefaultLayout"
import { SharedProps } from "@/types"
import { Page } from "@inertiajs/inertia"
import { usePage } from "@inertiajs/inertia-react"
import { HighlightOff } from "@mui/icons-material"
import { IconButton } from "@mui/material"

interface Props {
  back: () => void,
  next: () => void,
}

const AddStep1SegmentationWizard = (props: Props) => {
  const { theme } = usePage<Page<SharedProps>>().props
  return (
    <DefaultLayout theme={theme}>
      <>
        <Header
          title={'Sales Plan Template Configuration'}
          cbBack={props.back}
        />

        <div className="mt-8 min-h-[calc(100vh-154px)] border-t border-gray-200 flex">
          <div className="min-h-[calc(100vh-154px)] w-80 bg-gray-200 px-11 py-14">
            <ul className="flex flex-col space-y-14 -py-4 border-l-2 border-gray-300 border-dashed">
              <li className="text-xl flex items-center justify-start space-x-4">
                <div className="-ml-4 w-8 h-8 bg-main-fg text-main-bg rounded-full p-1 text-lg font-medium flex items-center justify-center">1</div>
                <div className="text-main-fg whitespace-nowrap">Segmentation</div>
              </li>
              <li className="text-xl flex items-center justify-start space-x-4">
                <div className="-ml-4 w-8 h-8 bg-main-bg text-gray-500 border border-gray-400 rounded-full p-1 text-lg font-medium flex items-center justify-center">2</div>
                <div className="text-gray-500 whitespace-nowrap">Competence objective</div>
              </li>
              <li className="text-xl flex items-ce<nter justify-start space-x-4">
                <div className="-ml-4 w-8 h-8 bg-main-bg text-gray-500 border border-gray-400 rounded-full p-1 text-lg font-medium flex items-center justify-center">3</div>
                <div className="text-gray-500 whitespace-nowrap">Energy objective</div>
              </li>
            </ul>
          </div>
          <div className="min-h-full p-10 grid grid-cols-1 gap-8 place-content-between">
            <div>
              <div className="text-lg text-gray-400">Step 1</div>
              <div className="mt-2 text-4xl font-semibold">Segmentation wizard: Design segments for targeting</div>
              <div className="mt-4 space-y-4 text-gray-500">
                <div>Please use the add sector/segment button to structure your organisations sales plan.</div>
                <div>The labels for both your segments are editable and should be adapted to how you segment your market. Your sales person will define their result objectives for their segments.</div>
              </div>

              <div className="mt-8 rounded-xl border border-gray-200 min-h-[300px] max-w-full overflow-auto px-4 py-8">
                <div className="max-w-fit min-h-[300px] m-auto px-4 py-8 flex items-stretch justify-center space-x-2">
                  <div className="grow flex flex-col space-y-2 max-w-fit min-w-[520px] h-full">
                    <table className="table-fixed w-full border-separate border-spacing-0 overflow-hidden bg-main-bg rounded-lg text-base text-main-fg text-left">
                      <thead>
                        <tr>
                          <th className="w-40 bg-gray-200 border-2 border-gray-200 border-r-0 last:border-r-2 border-b-main-bg first:rounded-tl-xl last:rounded-tr-xl truncate text-ellipsis overflow-hidden text-center p-2"></th>
                          <th className="w-40 bg-gray-200 border-2 border-gray-200 border-r-0 last:border-r-2 border-b-main-bg first:rounded-tl-xl last:rounded-tr-xl truncate text-ellipsis overflow-hidden text-center font-normal p-2">
                            <div className="flex items-center justify-center space-x-1">
                              <input className="w-full bg-gray-200 text-center px-1 focus:outline-primary" defaultValue="Buildings" />
                              <IconButton size="small"><HighlightOff /></IconButton>
                            </div>
                          </th>
                          <th className="w-40 bg-gray-200 border-2 border-gray-200 border-r-0 last:border-r-2 border-b-main-bg first:rounded-tl-xl last:rounded-tr-xl truncate text-ellipsis overflow-hidden text-center font-normal p-2">
                            <div className="flex items-center justify-center space-x-1">
                              <input className="w-full bg-gray-200 text-center px-1 focus:outline-primary" defaultValue="Industry" />
                              <IconButton size="small"><HighlightOff /></IconButton>
                            </div>
                          </th>
                          <th className="w-40 bg-gray-200 border-2 border-gray-200 border-r-0 last:border-r-2 border-b-main-bg first:rounded-tl-xl last:rounded-tr-xl truncate text-ellipsis overflow-hidden text-center font-normal p-2">
                            <div className="flex items-center justify-center space-x-1">
                              <input className="w-full bg-gray-200 text-center px-1 focus:outline-primary" defaultValue="Automotive" />
                              <IconButton size="small"><HighlightOff /></IconButton>
                            </div>
                          </th>
                          <th className="w-40 bg-gray-200 border-2 border-gray-200 border-r-0 last:border-r-2 border-b-main-bg first:rounded-tl-xl last:rounded-tr-xl truncate text-ellipsis overflow-hidden text-center font-normal p-2">
                            <div className="flex items-center justify-center space-x-1">
                              <input className="w-full bg-gray-200 text-center px-1 focus:outline-primary" placeholder="Type segment" defaultValue="" />
                              <IconButton size="small"><HighlightOff /></IconButton>
                            </div>
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="p-2 border-2 first:border-l-2 last:border-r-2 border-t-0 border-r-0">
                            <div className="flex items-center justify-center space-x-1">
                              <input className="w-full px-1 focus:outline-primary" defaultValue="Satisfy" />
                              <IconButton size="small"><HighlightOff /></IconButton>
                            </div>
                          </td>
                          <td className="p-2 border-2 first:border-l-2 last:border-r-2 border-t-0 border-r-0 bg-main-bg border-gray-200 text-sm text-gray-400 text-center">Sales ($)</td>
                          <td className="p-2 border-2 first:border-l-2 last:border-r-2 border-t-0 border-r-0 bg-main-bg border-gray-200 text-sm text-gray-400 text-center">Sales ($)</td>
                          <td className="p-2 border-2 first:border-l-2 last:border-r-2 border-t-0 border-r-0 bg-main-bg border-gray-200 text-sm text-gray-400 text-center">Sales ($)</td>
                          <td className="p-2 border-2 first:border-l-2 last:border-r-2 border-t-0 border-r-0 bg-main-bg border-gray-200 text-sm text-gray-400 text-center">Sales ($)</td>
                        </tr>
                        <tr>
                          <td className="p-2 border-2 first:border-l-2 last:border-r-2 border-t-0 border-r-0">
                            <div className="flex items-center justify-center space-x-1">
                              <input className="w-full px-1 focus:outline-primary" defaultValue="Grow" />
                              <IconButton size="small"><HighlightOff /></IconButton>
                            </div>
                          </td>
                          <td className="p-2 border-2 first:border-l-2 last:border-r-2 border-t-0 border-r-0 bg-main-bg border-gray-200 text-sm text-gray-400 text-center">Sales ($)</td>
                          <td className="p-2 border-2 first:border-l-2 last:border-r-2 border-t-0 border-r-0 bg-main-bg border-gray-200 text-sm text-gray-400 text-center">Sales ($)</td>
                          <td className="p-2 border-2 first:border-l-2 last:border-r-2 border-t-0 border-r-0 bg-main-bg border-gray-200 text-sm text-gray-400 text-center">Sales ($)</td>
                          <td className="p-2 border-2 first:border-l-2 last:border-r-2 border-t-0 border-r-0 bg-main-bg border-gray-200 text-sm text-gray-400 text-center">Sales ($)</td>
                        </tr>
                        <tr>
                          <td className="p-2 border-2 first:border-l-2 last:border-r-2 border-t-0 border-r-0 first:rounded-bl-xl last:rounded-br-xl">
                            <div className="flex items-center justify-center space-x-1">
                              <input className="w-full px-1 focus:outline-primary" placeholder="Type segment" defaultValue="" />
                              <IconButton size="small"><HighlightOff /></IconButton>
                            </div>
                          </td>
                          <td className="p-2 border-2 first:border-l-2 last:border-r-2 border-t-0 border-r-0 first:rounded-bl-xl last:rounded-br-xl bg-main-bg border-gray-200 text-sm text-gray-400 text-center">Sales ($)</td>
                          <td className="p-2 border-2 first:border-l-2 last:border-r-2 border-t-0 border-r-0 first:rounded-bl-xl last:rounded-br-xl bg-main-bg border-gray-200 text-sm text-gray-400 text-center">Sales ($)</td>
                          <td className="p-2 border-2 first:border-l-2 last:border-r-2 border-t-0 border-r-0 first:rounded-bl-xl last:rounded-br-xl bg-main-bg border-gray-200 text-sm text-gray-400 text-center">Sales ($)</td>
                          <td className="p-2 border-2 first:border-l-2 last:border-r-2 border-t-0 border-r-0 first:rounded-bl-xl last:rounded-br-xl bg-main-bg border-gray-200 text-sm text-gray-400 text-center">Sales ($)</td>
                        </tr>
                      </tbody>
                    </table>
                    <div className="rounded-md bg-gray-200 text-center h-8 flex items-center justify-center cursor-pointer select-none text-sm">+ Add</div>
                  </div>
                  <div className="w-8 rounded-md bg-gray-200 flex items-center mb-10 cursor-pointer select-none">
                    <div className="-rotate-90 whitespace-nowrap text-sm ml-[-2px]">+ Add</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full flex items-center justify-start">
              <button
                className="w-40 text-2xl bg-primary text-main-bg py-3 px-6 rounded-lg hover:bg-primary hover:text-main-bg"
                onClick={props.next}
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </>
    </DefaultLayout>
  )
}

export default AddStep1SegmentationWizard
