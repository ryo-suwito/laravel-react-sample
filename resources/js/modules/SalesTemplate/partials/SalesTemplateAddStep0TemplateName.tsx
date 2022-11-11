import FormField from "@/components/FormField"

interface Props {
  next: () => void,
}

const SalesTemplateAddTemplateName = (props: Props) =>  {

  return (
    <div className="flex min-h-screen p-8 bg-gray-300">
      <div className="m-auto w-8/12 lg:w-9/12 md:w-11/12 sm:w-full xs:w-full h-[702px] shadow-xl rounded-3xl overflow-hidden">
        <div className="w-full h-full bg-white relative px-[37px] py-28 grid grid-cols-1 place-content-between">
          <div>
            <div className="text-4xl font-semibold leading-[47px] text-center">Give your plan template a name</div>
            <div className="mx-auto w-1/4 mt-20">
              <FormField
                label={'Sales Plan Template Name'}
                placeholder={'Enter Sales Plan Template Name'}
                value={''}
                onChange={() => false}
              />
            </div>
          </div>

          <div className="w-full flex items-center justify-center">
            <button
              className="w-40 text-2xl bg-primary text-main-bg py-3 px-6 rounded-lg hover:bg-primary hover:text-main-bg"
              onClick={props.next}
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SalesTemplateAddTemplateName
