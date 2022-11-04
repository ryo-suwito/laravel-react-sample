import { Delete } from "@mui/icons-material"
import { IconButton } from "@mui/material"

interface Props {
  role?: string,
}
const DeleteIcon = (props: Props) => {
  return (
    <IconButton role={props.role ?? 'delete-icon'} color="error">
      <Delete fontSize="small" />
    </IconButton>
  )
}

export default DeleteIcon
