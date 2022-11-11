import { ReactElement } from "react"

interface Props {
  children: ReactElement
}

const GuestLayout = (props: Props) => {
  return (
    <div className="w-full h-full">
      {props.children}
    </div>
  )
}

export default GuestLayout
