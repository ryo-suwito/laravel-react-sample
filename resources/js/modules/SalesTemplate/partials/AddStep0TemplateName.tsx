import FormField from "@/components/FormField"
import { Errors, Page } from "@inertiajs/inertia"
import { useForm, usePage } from "@inertiajs/inertia-react"
import { useState, useEffect } from "react"
import toast from "react-hot-toast"
import route from "ziggy-js"
import { Props } from "../TemplateAdd"

const Step0AddTemplateName = () =>  {
  const props = usePage<Page<Props>>().props

  const [name, setName] = useState(props.template?.name ?? '')

  // Template name
  const [submit, setSubmit] = useState(false)
  const form = useForm()
  const { processing, errors } = form
  const handleSubmit = () => {
    const formData = {
      name: name,
    }
    form.setData(formData)
    setSubmit(true)
  }
  useEffect(() => {
    if (!submit) {
      return
    }

    const onError = (_errors: Errors) => {
      if (_errors != null) {
        toast.error('Please review and update or remove all the invalid fields before submitting')
      }
    }
    const onSuccess = (page) => {
      console.log('onSuccess', page)
      if (page.props?.flash?.message) {
        toast.success(page.props?.flash?.message)
      } else if (page.props?.flash?.error) {
        toast.error(page.props?.flash?.error)
      }
    }
    const options = {
      preserveScroll: true,
      onError: onError,
      onSuccess: onSuccess,
    }
    if (props.template != undefined) {
      form.put(route('templates.create.step0.save', props.template?.id), options)
    } else {
      form.post(route('templates.store'), options)
    }
    setSubmit(false)
  }, [form, submit])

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
                value={name}
                onChange={(v) => setName(v)}
                error={errors?.name ?? undefined}
              />
            </div>
          </div>

          <div className="w-full flex items-center justify-center">
            <button
              className="w-40 text-2xl bg-primary text-main-bg py-3 px-6 rounded-lg hover:bg-primary hover:text-main-bg disabled:opacity-50 disabled:cursor-disabled"
              disabled={processing}
              onClick={() => handleSubmit()}
            >
              {props.saving ? 'Saving...' : 'Next'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Step0AddTemplateName
