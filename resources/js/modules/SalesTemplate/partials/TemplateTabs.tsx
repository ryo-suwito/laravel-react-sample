import { __ } from "@/locale"
import { Inertia } from "@inertiajs/inertia"
import route from "ziggy-js"

interface Props {
  active: string,
}
const TemplateTabs = (props: Props) => {
  return (
    <div className="flex overflow-hidden -mx-6">
      <div className="flex justify-between space-x-12 overflow-y-hidden overflow-x-auto w-full max-w-full px-[60px] border-b border-gray-200">
        <ul className="grow space-x-8 flex whitespace-nowrap">
          <li className="cursor-pointer">
            <a className={`flex pt-3 pb-2.5 border-b-2 -mb-px ${props.active == 'plans' ? 'text-primary border-current' : 'text-gray-400 border-transparent hover:border-gray-400'}`}
              onClick={() => Inertia.visit(route('plans.index'))}
            >
              {__('sales_plan.sales_plan')}
            </a>
          </li>
          <li className="cursor-pointer">
            <a className={`flex pt-3 pb-2.5 border-b-2 -mb-px ${props.active == 'historic' ? 'text-primary border-current' : 'text-gray-400 border-transparent hover:border-gray-400'}`}
              onClick={() => Inertia.visit(route('plans.index'))}
            >
              {__('sales_plan.historic_sales_plan')}
            </a>
          </li>
          <li className="cursor-pointer">
            <a className={`flex pt-3 pb-2.5 border-b-2 -mb-px ${props.active == 'templates' ? 'text-primary border-current' : 'text-gray-400 border-transparent hover:border-gray-400'}`}
              onClick={() => Inertia.visit(route('templates.index'))}
            >
              {__('sales_plan.templates')}
            </a>
          </li>
        </ul>
      </div>
    </div>
  )
}

export default TemplateTabs
