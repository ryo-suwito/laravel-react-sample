import { ReactElement } from "react"

interface Props {
  title: string|ReactElement,
  onClick: () => void,
  className?: string,
  disabled?: boolean,
}
const PrimaryButton = (props: Props) => {
  return (
    <button
      className={[
        'px-6 py-2.5 rounded-lg',
        props.className ?? 'bg-primary text-main-bg font-medium hover:shadow-md',
        'disabled:bg-[#E9ECF5] disabled:text-brand-grey-menu disabled:shadow-none disabled:cursor-disabled'
      ].join(' ')}
      disabled={props.disabled}
      onClick={props.onClick}
    >
      {props.title}
    </button>
  )
}

export default PrimaryButton
