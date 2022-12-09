import { Inertia } from "@inertiajs/inertia"
import { useState } from "react"
import toast from "react-hot-toast";
import route from "ziggy-js"

interface Props {
  routeName: string,
  cbSuccess?: () => void,
  cbError?: () => void,
}

export default function useConfirmDeletes(props: Props) {
//   const { show } = useContext(SnackbarContext)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [record, setRecord] = useState<any>(null)
  const confirmDelete = (e, row) => {
    e.preventDefault()
    e.stopPropagation()
    setDeleteOpen(true)
    setRecord(row)
  }
  const cancelDelete = () => {
    setDeleteOpen(false)
    setRecord(null)
  }
  const [isDeleting, setIsDeleting] = useState(false)
  const confirmedDelete = async () => {
    setIsDeleting(true)
    const options = {
      preserveScroll: true,
      onSuccess: (page) => {
        console.log(page.props)
        if (page.props?.flash?.message != null) {
          toast.success(page.props?.flash?.message)
          cancelDelete()
          if (props.cbSuccess) {
            props.cbSuccess()
          }
        } else if (page.props?.flash?.error != null) {
          toast.error(page.props?.flash?.error)
          if (props.cbError) {
            props.cbError()
          }
        }
        setIsDeleting(false)
      }
    }
    Inertia.delete(route(props.routeName, record?.id ?? 0), options)
  }

  return {
    deleteOpen,
    isDeleting,
    recordToDelete: record,
    confirmDelete,
    cancelDelete,
    confirmedDelete,
  }
}