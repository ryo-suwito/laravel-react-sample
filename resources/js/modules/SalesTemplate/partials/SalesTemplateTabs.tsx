import { Inertia } from "@inertiajs/inertia"
import route from "ziggy-js"

interface Props {
  active: string,
}
const SalesTemplateTabs = (props: Props) => {
  return (
    <div className="flex overflow-hidden -mx-6">
      <div className="flex justify-between space-x-12 overflow-y-hidden overflow-x-auto w-full max-w-full px-[60px] border-b border-gray-200">
        <ul className="grow space-x-8 flex whitespace-nowrap">
          <li className="cursor-pointer">
            <a className={`flex text-xl font-semibold pt-3 pb-2.5 border-b-2 -mb-px ${props.active == 'active_sales_plan' ? 'text-primary border-current' : 'text-gray-400 border-transparent hover:border-gray-400'}`}
              onClick={() => Inertia.visit('/sales-plan/active')}
            >
              Active sales plan
            </a>
          </li>
          <li className="cursor-pointer">
            <a className={`flex text-xl font-semibold pt-3 pb-2.5 border-b-2 -mb-px ${props.active == 'historic_sales_plan' ? 'text-primary border-current' : 'text-gray-400 border-transparent hover:border-gray-400'}`}
              onClick={() => Inertia.visit('/sales-plan/historic')}
            >
              Historic sales plan
            </a>
          </li>
          <li className="cursor-pointer">
            <a className={`flex text-xl font-semibold pt-3 pb-2.5 border-b-2 -mb-px ${props.active == 'templates' ? 'text-primary border-current' : 'text-gray-400 border-transparent hover:border-gray-400'}`}
              onClick={() => Inertia.visit(route('sales-templates.index'))}
            >
              Templates
            </a>
          </li>
        </ul>
      </div>
    </div>
  )
}

export default SalesTemplateTabs
