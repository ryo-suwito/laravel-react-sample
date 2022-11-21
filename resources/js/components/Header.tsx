import { Inertia } from "@inertiajs/inertia"
import { ArrowBack } from "@mui/icons-material"
import { IconButton } from "@mui/material"
import { ReactElement } from "react"

interface Props {
  title?: string|ReactElement,
  endHeader?: ReactElement,
  backUrl?: string,

}
const Header = (props: Props) => {
  return (
    <div className="-mt-4 mx-8 flex items-center justify-start space-x-4">
      {props.backUrl ? <div>
        <IconButton
          className="text-main-fg"
          onClick={() => props.backUrl ? Inertia.visit(props.backUrl) : false}
        >
          <ArrowBack />
        </IconButton>
      </div> : undefined}
      {typeof props.title == 'string' ? <div className="text-[40px] font-bold">{props.title ?? ''}</div> : (props.title ?? undefined)}
      {props.endHeader ?? undefined}
    </div>
  )
}

export default Header
