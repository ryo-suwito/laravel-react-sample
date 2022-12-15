import PrimaryButton from "@/components/PrimaryButton"
import SecondaryButton from "@/components/SecondaryButton"
import { __ } from "@/locale"
import { TemplateData } from "@/types"
import { Errors, Inertia, Page } from "@inertiajs/inertia"
import { useForm, usePage } from "@inertiajs/inertia-react"
import Grid from "@mui/material/Grid"
import { useState, useEffect } from "react"
import toast from "react-hot-toast"
import route from "ziggy-js"
import { Props } from "../SalesPlanAdd"

interface PageProps extends Props {
  templates: TemplateData[],
}

const AddStep0SelectTemplate = () =>  {
  const pageProps = usePage<Page<PageProps>>().props

  // Template name
  const [submit, setSubmit] = useState(false)
  const [templateId, setTemplateId] = useState(null)
  const form = useForm()
  const { processing } = form
  const handleUseTemplate = (template) => {
    setTemplateId(template.id)
    form.setData({
      template_id: template.id,
    })
    setSubmit(true)
  }
  useEffect(() => {
    if (!submit) {
      return
    }

    const onError = (_errors: Errors) => {
      if (_errors != null) {
        toast.error(__('text.review_validation_errors'))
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
    form.post(route('plans.create.step0.save'), options)
    setSubmit(false)
  }, [form, submit])

  return (
    <div className="flex min-h-screen p-8 bg-gray-300">
      <div className="m-auto bg-white w-8/12 lg:w-9/12 md:w-11/12 sm:w-full xs:w-full h-[702px] shadow-xl rounded-3xl overflow-hidden">
        <div className="w-full h-full relative px-[37px] py-16">
          <div className="space-y-6">
            <div className="space-y-1">
              <div className="text-h1 font-semibold leading-[47px] text-center">{__('sales_plan.sales_plan_templates')}</div>
              <div className="text-center">{__('sales_plan.select_sales_plan_template_note')}</div>
            </div>
            <div className="mx-auto w-full h-[410px] px-2 overflow-hidden overflow-y-auto">
              <Grid container spacing={1.5}>
                {pageProps.templates.map(row => (
                  <Grid key={row.id} item md={12}>
                    <div className="rounded-lg border border-gray-200 px-6 py-2.5 flex items-center justify-between space-x-4">
                      <div className="grow text-h2 font-medium truncate text-ellipsis">
                        {row.name}
                      </div>
                      <div className="flex items-center justify-end space-x-4">
                        <PrimaryButton
                          title={__('sales_plan.use_template')}
                          onClick={() => handleUseTemplate(row)}
                          disabled={templateId == row.id && processing}
                        />
                      </div>
                    </div>
                  </Grid>
                ))}
              </Grid>
            </div>
            <div className="text-center">
              <SecondaryButton
                title={__('general.cancel')}
                onClick={() => Inertia.visit(route('plans.index'))}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AddStep0SelectTemplate
