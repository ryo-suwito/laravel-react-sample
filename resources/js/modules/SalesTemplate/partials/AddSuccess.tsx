import { Inertia, Page } from "@inertiajs/inertia"
import { usePage } from "@inertiajs/inertia-react"
import route from "ziggy-js"
import { Props } from "../TemplateAdd"

const AddSuccess = () =>  {
  const props = usePage<Page<Props>>().props

  return (
    <div className="flex min-h-screen p-8 bg-gray-300">
      <div className="m-auto w-8/12 lg:w-9/12 md:w-11/12 sm:w-full xs:w-full h-[702px] shadow-xl rounded-3xl overflow-hidden">
        <div className="w-full h-full bg-white relative px-[37px] py-28 grid grid-cols-1 place-content-between">
          <div className="flex flex-col items-center justify-center space-y-6">
            <div className="w-52 h-52 bg-gray-200 rounded-full"></div>
            <div className="text-4xl font-semibold leading-[47px] text-center">Great! {props.template?.name ?? 'Template'} is Configured</div>
            <div>Now you can make sales plan using on this sales plan template</div>
          </div>

          <div className="w-full flex items-center justify-center">
            <button
              className="w-40 text-2xl bg-primary text-main-bg py-3 px-6 rounded-lg hover:bg-primary hover:text-main-bg"
              onClick={() => Inertia.visit(route('templates.index'))}
            >
              Ok!
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AddSuccess
