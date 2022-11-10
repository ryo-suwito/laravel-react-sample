import { FormLabel, FormHelperText } from "@mui/material"

interface Props {
  label: string,
  placeholder?: string,
  value: any,
  onChange: (value: any) => void,
  error?: string|string[],
}

const FormField = (props: Props) => {
  return (
    <div className="flex flex-col space-y-2">
      <FormLabel>{props.label}</FormLabel>
      <input className={`px-4 py-2 bg-gray-200 rounded-md border-2 border-${props.error ? 'error':'transparent'}`}
        placeholder={props.placeholder}
        value={props.value}
        onChange={e => props.onChange(e.target.value)}
      />
      {props.error ? <FormHelperText error>{props.error}</FormHelperText> : undefined}
    </div>
  )
}

export default FormField
