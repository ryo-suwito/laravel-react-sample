
interface Props {
  next: () => void,
  back: () => void,
}

const SalesTemplateAddIntro2 = (props: Props) =>  {

  return (
    <div className="flex min-h-screen p-8 bg-gray-300">
      <div className="m-auto w-8/12 lg:w-9/12 md:w-11/12 sm:w-full xs:w-full h-[702px] shadow-xl rounded-3xl overflow-hidden grid grid-cols-2 gap-0">
        <div className="flex min-h-full bg-primary lg:px-8 lg:py-28 md:px-8 md:py-10">
          <div className="my-auto w-full relative">
            <div className="-rotate-90 w-[231px] h-[19px] flex flex-col space-y-0 ml-[-105px] mt-[119px] absolute leading-[12px] text-main-bg">
              <div className="whitespace-nowrap">Horizontal Segments (Editable0)</div>
              <div className="text-sm whitespace-nowrap">Some predefined</div>
            </div>
            <div className="ml-[39px] flex flex-col space-y-1">
              <div className="text-main-bg text-center">Vertical Segments (Editable)</div>
              <table className="table-fixed w-full border-separate border-spacing-0 overflow-hidden bg-main-bg rounded-lg text-base text-main-fg text-left">
                <thead>
                  <tr>
                    <th className="bg-gray-200 border-2 border-gray-200 border-r-0 last:border-r-2 border-b-main-bg first:rounded-tl-xl last:rounded-tr-xl truncate text-ellipsis overflow-hidden text-center p-2"></th>
                    <th className="bg-gray-200 border-2 border-gray-200 border-r-0 last:border-r-2 border-b-main-bg first:rounded-tl-xl last:rounded-tr-xl truncate text-ellipsis overflow-hidden text-center text-xl font-normal px-2 py-3">Buildings</th>
                    <th className="bg-gray-200 border-2 border-gray-200 border-r-0 last:border-r-2 border-b-main-bg first:rounded-tl-xl last:rounded-tr-xl truncate text-ellipsis overflow-hidden text-center text-xl font-normal px-2 py-3">Industry</th>
                    <th className="bg-gray-200 border-2 border-gray-200 border-r-0 last:border-r-2 border-b-main-bg first:rounded-tl-xl last:rounded-tr-xl truncate text-ellipsis overflow-hidden text-center text-xl font-normal px-2 py-3">Automotive</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="px-6 py-3 border-2 first:border-l-2 last:border-r-2  border-t-0 border-r-0 text-xl font-normal">Satisfy</td>
                    <td className="px-6 py-3 border-2 first:border-l-2 last:border-r-2  border-t-0 border-r-0 bg-main-bg border-gray-200"></td>
                    <td className="px-6 py-3 border-2 first:border-l-2 last:border-r-2  border-t-0 border-r-0 bg-main-bg border-gray-200"></td>
                    <td className="px-6 py-3 border-2 first:border-l-2 last:border-r-2  border-t-0 border-r-0 bg-main-bg border-gray-200"></td>
                  </tr>
                  <tr>
                    <td className="px-6 py-3 border-2 first:border-l-2 last:border-r-2  border-t-0 border-r-0 text-xl font-normal">Grow</td>
                    <td className="px-6 py-3 border-2 first:border-l-2 last:border-r-2  border-t-0 border-r-0 bg-main-bg border-gray-200"></td>
                    <td className="px-6 py-3 border-2 first:border-l-2 last:border-r-2  border-t-0 border-r-0 bg-main-bg border-gray-200"></td>
                    <td className="px-6 py-3 border-2 first:border-l-2 last:border-r-2  border-t-0 border-r-0 bg-main-bg border-gray-200"></td>
                  </tr>
                  <tr>
                    <td className="px-6 py-3 border-2 first:border-l-2 last:border-r-2  border-t-0 border-r-0 first:rounded-bl-xl last:rounded-br-xl text-xl font-normal">New</td>
                    <td className="px-6 py-3 border-2 first:border-l-2 last:border-r-2  border-t-0 border-r-0 first:rounded-bl-xl last:rounded-br-xl bg-main-bg border-gray-200"></td>
                    <td className="px-6 py-3 border-2 first:border-l-2 last:border-r-2  border-t-0 border-r-0 first:rounded-bl-xl last:rounded-br-xl bg-main-bg border-gray-200"></td>
                    <td className="px-6 py-3 border-2 first:border-l-2 last:border-r-2  border-t-0 border-r-0 first:rounded-bl-xl last:rounded-br-xl bg-main-bg border-gray-200"></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <div className="h-full bg-white relative px-[37px] pt-[140px] pb-[40px] grid grid-cols-1 place-content-between">
          <div>
            <div className="text-4xl font-semibold leading-[47px]">Configuration wizard: Example</div>
            <div className="text-xl text-gray-500 mt-[18px] space-y-6">
              <div>In the following screen you'll configure your teams sales plan using the proven RACE™ methodology. This plan will developed yearly and reviewed on a XXX basis, as part of the sales performance reviews (which you defined in the previous screen) between your sales managers and sales person. </div>
              <div>Firstly, you define sales segments (verticals) and then optionally adding standard horizonal segments.</div>
              <div>Your sales team then builds their own RACE plans around this structure.</div>
            </div>
          </div>

          <div className="w-full flex items-center justify-between">
            <div className="flex items-center justify-start space-x-5">
              <div className="w-5 h-5 rounded-full bg-blue-light"></div>
              <div className="w-[30px] h-[30px] rounded-full border border-primary p-1 flex items-center justify-center">
                <div className="w-4 h-4 rounded-full bg-primary"></div>
              </div>
            </div>
            <div className="space-x-3">
              <button
                className="w-28 text-2xl bg-main-bg text-secondary py-3 px-6 rounded-lg border border-secondary hover:bg-main-bg hover:text-secondary"
                onClick={props.back}
              >
                Back
              </button>
              <button
                className="w-28 text-2xl bg-primary text-main-bg py-3 px-6 rounded-lg hover:bg-primary hover:text-main-bg"
                onClick={props.next}
              >
                Ok!
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SalesTemplateAddIntro2
