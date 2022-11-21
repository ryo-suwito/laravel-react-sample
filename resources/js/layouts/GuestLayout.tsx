import { ReactElement } from "react"

interface Props {
  children: ReactElement
}

const GuestLayout = (props: Props) => {
  return (
    <main>
      {props.children}
    </main>
  )
}

export default GuestLayout
