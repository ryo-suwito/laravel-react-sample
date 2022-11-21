import { Edit } from "@mui/icons-material"
import { IconButton } from "@mui/material"

interface Props {
  role?: string,
  onClick: (e:any) => void,
}
const EditIcon = (props: Props) => {
  const handleClick = (e:any) => {
    e.preventDefault()
    e.stopPropagation()
    props.onClick(e)
  }
  return (
    <IconButton role={props.role ?? 'edit-icon'} color="primary" onClick={handleClick}>
      <Edit fontSize="small" />
    </IconButton>
  )
}

export default EditIcon
