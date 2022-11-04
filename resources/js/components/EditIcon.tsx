import { Edit } from "@mui/icons-material"
import { IconButton } from "@mui/material"

interface Props {
  role?: string,
}
const EditIcon = (props: Props) => {
  return (
    <IconButton role={props.role ?? 'edit-icon'} color="primary">
      <Edit fontSize="small" />
    </IconButton>
  )
}

export default EditIcon
