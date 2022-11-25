import { Button, Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions } from "@mui/material"
import { ReactElement } from "react"


interface Props {
  role: string,
  title: string|ReactElement,
  body: string|ReactElement,
  deleteOpen: boolean,
  isDeleting: boolean,
  cancelDelete: () => void,
  confirmedDelete: () => void,
  cancelText?: string,
  deleteText?: string,
  deletingText?: string,
}
const ConfirmDeleteDialog = (props: Props) => {
  return (
    <Dialog
      role={props.role}
      open={props.deleteOpen}
      onClose={props.cancelDelete}
      fullWidth
      maxWidth="xs"
    >
      <DialogTitle className="text-error font-bold">
        {props.title}
      </DialogTitle>
      <DialogContent>
        <DialogContentText className="font-semibold">
          {props.body}
        </DialogContentText>
      </DialogContent>
      <DialogActions className="px-4 pb-4 flex items-center justify-end space-x-4">
        <Button
          className="bg-brand-neutral-light rounded-lg px-6 py-2.5 text-brand-neutral hover:bg-brand-neutral-light"
          onClick={props.cancelDelete}
        >
          {props.cancelText ?? 'Cancel'}
        </Button>
        <Button variant="contained"
          color="error"
          className="bg-error rounded-lg px-6 py-2.5 text-white hover:bg-error"
          disabled={props.isDeleting}
          onClick={props.confirmedDelete}
        >
          {props.isDeleting ? (props.deletingText ?? 'Deleting...') : (props.deleteText ?? 'Delete')}
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default ConfirmDeleteDialog
