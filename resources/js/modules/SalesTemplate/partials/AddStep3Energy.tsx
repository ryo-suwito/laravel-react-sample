import Header from "@/components/Header"
import DefaultLayout from "@/layouts/DefaultLayout"
import { SharedProps } from "@/types"
import { Errors, Page } from "@inertiajs/inertia"
import { useForm, usePage } from "@inertiajs/inertia-react"
import { Check } from "@mui/icons-material"
import { FormControlLabel, Switch } from "@mui/material"
import { useState, useEffect } from "react"
import toast from "react-hot-toast"
import route from "ziggy-js"
import { Props } from "../TemplateAdd"

interface AddStep3Props {
  back: () => void,
  next: () => void,
}

const AddStep3Energy = (props: AddStep3Props) => {
  const addProps = usePage<Page<Props>>().props

  const [energy, setEnergy] = useState(addProps.template?.energy ?? 0)

  // Template competence
  const [submit, setSubmit] = useState(false)
  const form = useForm()
  const { processing } = form
  const handleSubmit = () => {
    const formData = {
      energy: energy,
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

    form.put(route('templates.create.step3.save', addProps.template?.id), options)
    setSubmit(false)
  }, [form, submit])

  return (
    <DefaultLayout theme={addProps.theme}>
      <>
        <Header
          title={'Sales Plan Template Configuration'}
          cbBack={props.back}
        />

        <div className="mt-8 min-h-[calc(100vh-154px)] border-t border-gray-200 flex">
          <div className="min-h-[calc(100vh-154px)] w-80 bg-gray-200 px-11 py-14">
            <ul className="flex flex-col space-y-14 -py-4 border-l-2 border-main-fg">
              <li className="text-xl flex items-center justify-start space-x-4">
                <div className="-ml-4 w-8 h-8 bg-main-fg text-main-bg rounded-full p-1 text-lg font-medium flex items-center justify-center">
                  <Check />
                </div>
                <div className="text-main-fg whitespace-nowrap">Segmentation</div>
              </li>
              <li className="text-xl flex items-center justify-start space-x-4">
                <div className="-ml-4 w-8 h-8 bg-main-fg text-main-bg rounded-full p-1 text-lg font-medium flex items-center justify-center">
                  <Check />
                </div>
                <div className="text-gray-500 whitespace-nowrap">Competence objective</div>
              </li>
              <li className="text-xl flex items-ce<nter justify-start space-x-4">
              <div className="-ml-4 w-8 h-8 bg-main-fg text-main-bg rounded-full p-1 text-lg font-medium flex items-center justify-center">3</div>
                <div className="text-main-fg whitespace-nowrap">Energy objective</div>
              </li>
            </ul>
          </div>
          <div className="min-h-full p-10 grid grid-cols-1 gap-8 place-content-between">
            <div>
              <div className="text-lg text-gray-400">Step 3</div>
              <div className="mt-2 text-4xl font-semibold">Configuration wizard: Energy</div>
              <div className="mt-4 space-y-4 text-gray-500">
                <div>In this section your sales people and sales managers will define the Energy (motivation and engagement) they need to develop competencies and execute their sales activities successfully.</div>
                <div>They will also define the activities needed to achieve this  Energy (motivation) objective.</div>
                <div>Sales people and sales managers will define Energy by those 3 details.</div>
              </div>
              <div className="mt-6">
                <ol className="text-lg">
                  <li>1. Energy Objective</li>
                  <li>2. Development Action</li>
                  <li>3. Due Date</li>
                </ol>
              </div>
              <div className="mt-6">
                <div className="text-lg">Example</div>
                <table className="table-fixed w-full border-separate border-spacing-0 overflow-hidden bg-main-bg rounded-lg text-base text-main-fg text-left">
                  <thead>
                    <tr>
                      <th className="w-2/5 bg-gray-100 border-2 border-gray-100 border-r-0 last:border-r-2 border-b-main-bg first:rounded-tl-xl last:rounded-tr-xl px-6 py-3 text-lg font-medium">
                        Energy Object
                      </th>
                      <th className="w-2/5 bg-gray-100 border-2 border-gray-100 border-r-0 last:border-r-2 border-b-main-bg first:rounded-tl-xl last:rounded-tr-xl px-6 py-3 text-lg font-medium">
                        Development Action
                      </th>
                      <th className="w-1/5 bg-gray-100 border-2 border-gray-100 border-r-0 last:border-r-2 border-b-main-bg first:rounded-tl-xl last:rounded-tr-xl px-6 py-3 text-lg font-medium">
                        Due Date
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="text-lg text-gray-400">
                      <td className="px-6 py-2 border-2 border-t-0 border-x-0 first:border-l-2 last:border-r-2 first:rounded-bl-xl last:rounded-br-xl bg-main-bg border-gray-100">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sit lobortis urna ut.
                      </td>
                      <td className="px-6 py-2 border-2 border-t-0 border-x-0 first:border-l-2 last:border-r-2 first:rounded-bl-xl last:rounded-br-xl bg-main-bg border-gray-100">
                        Sit quam tortor sed nulla nibh duis.
                      </td>
                      <td className="px-6 py-2 border-2 border-t-0 border-x-0 first:border-l-2 last:border-r-2 first:rounded-bl-xl last:rounded-br-xl bg-main-bg border-gray-100">
                        DD/MM/YYYY
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="mt-6">
                <FormControlLabel
                  control={(
                    <Switch
                      checked={energy == 1}
                      onChange={e => setEnergy(e.target.checked ? 1 : 0)}
                    />
                  )}
                  label={<div className="text-lg select-none">Add Energy?</div>}
                />
              </div>
            </div>
            <div className="w-full flex items-center justify-start space-x-3">
              <button
                className="text-2xl bg-main-bg text-main-fg py-3 px-6 rounded-lg border border-primary hover:bg-main-bg"
                onClick={props.back}
              >
                Back
              </button>
              <button
                className="text-2xl bg-primary text-main-bg py-3 px-6 rounded-lg hover:bg-primary hover:text-main-bg disabled:opacity-50 disabled:cursor-disabled"
                disabled={processing}
                onClick={() => handleSubmit()}
              >
                {processing ? 'Saving...' : 'Save & Review'}
              </button>
            </div>
          </div>
        </div>
      </>
    </DefaultLayout>
  )
}

export default AddStep3Energy
