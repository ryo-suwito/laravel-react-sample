import { Inertia } from "@inertiajs/inertia"
import { ArrowBack } from "@mui/icons-material"
import { IconButton } from "@mui/material"
import { ReactElement } from "react"

interface Props {
  title?: string|ReactElement,
  endHeader?: ReactElement,
  backUrl?: string,
  cbBack?: () => void,
}
const Header = (props: Props) => {
  const handleBack = () => {
    if (props.backUrl) {
      return Inertia.visit(props.backUrl)
    } else if (props.cbBack) {
      return props.cbBack()
    }
  }
  return (
    <div className="-mt-4 mx-8 flex items-center justify-start space-x-4">
      {(props.backUrl || props.cbBack) ? <div>
        <IconButton className="text-main-fg" onClick={handleBack}>
          <ArrowBack />
        </IconButton>
      </div> : undefined}
      {typeof props.title == 'string' ? <div className="text-4xl font-bold">{props.title ?? ''}</div> : (props.title ?? undefined)}
      {props.endHeader ?? undefined}
    </div>
  )
}

export default Header
