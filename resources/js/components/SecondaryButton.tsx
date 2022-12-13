import { MouseEventHandler, ReactElement } from "react"

interface Props {
  title: string|ReactElement,
  onClick: () => void,
  className?: string,
  disabled?: boolean,
}
const SecondaryButton = (props: Props) => {
  return (
    <button
      className={[
        'px-6 py-2.5 rounded-lg',
        props.className ?? 'border border-secondary text-secondary font-semibold hover:shadow-md'
      ].join(' ')}
      onClick={props.onClick}
    >
      {props.title}
    </button>
  )
}

export default SecondaryButton
