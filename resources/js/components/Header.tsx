import { ArrowBack } from "@mui/icons-material"
import { IconButton } from "@mui/material"
import { ReactElement } from "react"

interface Props {
  header?: string|ReactElement,
  endHeader?: ReactElement,
  backUrl?: string,

}
const Header = (props: Props) => {
  return (
    <div className="-mt-4 mx-8 flex items-center justify-start space-x-4">
      {props.backUrl ? <div>
        <IconButton component="a" href={props.backUrl ?? '#'}>
          <ArrowBack />
        </IconButton>
      </div> : undefined}
      {typeof props.header == 'string' ? <div className="text-[40px] font-bold">{props.header ?? ''}</div> : (props.header ?? undefined)}
      {props.endHeader ?? undefined}
    </div>
  )
}

export default Header
