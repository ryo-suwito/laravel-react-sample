import { Delete } from "@mui/icons-material"
import { IconButton } from "@mui/material"

interface Props {
  role?: string,
  onClick: (e:any) => void,
}
const DeleteIcon = (props: Props) => {
  return (
    <IconButton role={props.role ?? 'delete-icon'} color="error" onClick={props.onClick}>
      <Delete fontSize="small" />
    </IconButton>
  )
}

export default DeleteIcon
