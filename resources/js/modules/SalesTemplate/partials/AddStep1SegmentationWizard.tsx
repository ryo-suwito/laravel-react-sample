import Header from "@/components/Header"
import DefaultLayout from "@/layouts/DefaultLayout"
import { SharedProps } from "@/types"
import { Errors, Page } from "@inertiajs/inertia"
import { useForm, usePage } from "@inertiajs/inertia-react"
import { HighlightOff } from "@mui/icons-material"
import { IconButton, Tooltip } from "@mui/material"
import { useEffect, useState } from "react"
import toast from "react-hot-toast"

interface Props {
  back: () => void,
  next: () => void,

}

interface PageProps extends SharedProps {
  save_url: string,
  primary_entries: number,
  secondary_entries: number,
}

const AddStep1SegmentationWizard = (props: Props) => {
  const pageProps = usePage<Page<PageProps>>().props

  // const [segments, setSegments] = useState({
  //   primary: [],
  //   secondary: [],
  // })
  const [columns, setColumns] = useState<string[]>(new Array(pageProps.primary_entries ?? 3).fill('') as string[])
  const [rows, setRows] = useState<string[]>(new Array(pageProps.secondary_entries ?? 2).fill('') as string[])

  const addColumn = () => {
    let _columns = [...columns]
    _columns.push('')
    setColumns(_columns)
  }
  const removeColumn = (index) => {
    let _columns = [...columns]
    _columns.splice(index, 1)
    setColumns(_columns)
  }
  const updateColumn = (value, index) => {
    let _columns = columns.map((col, colIndex) => {
      if (colIndex == index) {
        return value
      } else {
        return col
      }
    })
    setColumns(_columns)
  }

  const addRows = () => {
    let _rows = [...rows]
    _rows.push('')
    setRows(_rows)
  }
  const removeRow = (index) => {
    let _rows = [...rows]
    _rows.splice(index, 1)
    setRows(_rows)
  }
  const updateRow = (value, index) => {
    let _rows = rows.map((row, rowIndex) => {
      if (rowIndex == index) {
        return value
      } else {
        return row
      }
    })
    setRows(_rows)
  }

  const [submit, setSubmit] = useState(false)
  const form = useForm()
  const { processing, errors } = form
  const handleSave = () => {
    form.setData({
      primary: columns,
      secondary: rows,
    })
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
        props.next()
      } else if (page.props?.flash?.error) {
        toast.error(page.props?.flash?.error)
      }
    }
    const options = {
      preserveScroll: true,
      onError: onError,
      onSuccess: onSuccess,
    }
    form.put(pageProps.save_url, options)
    setSubmit(false)
  }, [form, submit])

  return (
    <DefaultLayout theme={pageProps.theme}>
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
                <div className="max-w-sm min-h-[300px] m-auto px-4 py-8 flex items-stretch justify-center space-x-2">
                  <div className="grow flex flex-col space-y-2">
                    <table className="table-fixed w-full border-separate border-spacing-0 overflow-hidden bg-main-bg rounded-lg text-base text-main-fg text-left">
                      <thead>
                        <tr>
                          <th className="w-40 bg-gray-200 text-gray-200 select-none border-2 border-gray-200 border-r-0 last:border-r-2 border-b-main-bg first:rounded-tl-xl last:rounded-tr-xl truncate text-ellipsis overflow-hidden text-center p-2">
                            SEGMENTS
                          </th>
                          {columns.map((_col, colIndex) => (
                            <th key={colIndex} className="w-40 bg-gray-200 border-2 border-gray-200 border-r-0 last:border-r-2 border-b-main-bg first:rounded-tl-xl last:rounded-tr-xl truncate text-ellipsis overflow-hidden text-center font-normal p-2">
                              <div className="flex items-center justify-center space-x-1">
                                <Tooltip title={errors[`primary.${colIndex}`] ?? `${columns[colIndex] ? 'Edit' : 'Type'} primary segment`}>
                                  <input
                                    className={[
                                      'w-full bg-gray-200 rounded text-center px-1 placeholder:text-sm',
                                      errors[`primary.${colIndex}`] ? 'border border-error focus:outline-error' : 'focus:outline-primary',
                                    ].join(' ')}
                                    placeholder="Primary segment"
                                    value={columns[colIndex]}
                                    onChange={(e) => updateColumn(e.target.value, colIndex)}
                                  />
                                </Tooltip>
                                <IconButton size="small" tabIndex={-1} onClick={() => removeColumn(colIndex)}><HighlightOff /></IconButton>
                              </div>
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {rows.map((_row, rowIndex) => (<tr key={rowIndex}>
                          <td className={[
                            'p-2 border-2 first:border-l-2 last:border-r-2 border-t-0 border-r-0',
                            rowIndex == (rows.length-1) ? 'first:rounded-bl-xl last:rounded-br-xl' : '',
                          ].join(' ')}>
                            <div className="flex items-center justify-center space-x-1">
                              <Tooltip title={errors[`secondary.${rowIndex}`] ?? `${rows[rowIndex] ? 'Edit' : 'Type'} secondary segment`}>
                                <input
                                  className={[
                                    'w-full rounded text-center px-1 focus:outline-primary placeholder:text-sm',
                                    errors[`secondary.${rowIndex}`] ? 'border border-error focus:outline-error' : 'focus:outline-primary',
                                  ].join(' ')}
                                  placeholder="Secondary segment"
                                  value={rows[rowIndex]}
                                  onChange={(e) => updateRow(e.target.value, rowIndex)}
                                />
                              </Tooltip>
                              <IconButton size="small" tabIndex={-1} onClick={() => removeRow(rowIndex)}><HighlightOff /></IconButton>
                            </div>
                          </td>
                          {columns.map((_col, colIndex) => (<td key={`cell-${rowIndex}-${colIndex}`}
                            className={[
                              'p-2 border-2 first:border-l-2 last:border-r-2 border-t-0 border-r-0 bg-main-bg border-gray-200 text-sm text-gray-400 text-center',
                              rowIndex == (rows.length-1) ? 'first:rounded-bl-xl last:rounded-br-xl' : '',
                            ].join(' ')}
                          >Sales ($)</td>))}
                        </tr>))}
                      </tbody>
                    </table>
                    <div className="rounded-md bg-gray-200 text-center h-8 flex items-center justify-center cursor-pointer select-none text-sm" onClick={() => addRows()}>+ Add</div>
                  </div>
                  <div className="w-8 rounded-md bg-gray-200 flex items-center mb-10 cursor-pointer select-none" onClick={() => addColumn()}>
                    <div className="-rotate-90 whitespace-nowrap text-sm ml-[-2px]">+ Add</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full flex items-center justify-start">
              <button
                className="w-40 text-2xl bg-primary text-main-bg py-3 px-6 rounded-lg hover:bg-primary hover:text-main-bg"
                disabled={processing}
                onClick={() => handleSave()}
              >
                {processing ? 'Saving...' : 'Next'}
              </button>
            </div>
          </div>
        </div>
      </>
    </DefaultLayout>
  )
}

export default AddStep1SegmentationWizard
