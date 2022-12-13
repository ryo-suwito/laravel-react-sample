import { AdapterMoment } from '@mui/x-date-pickers/AdapterMoment'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { DatePicker } from '@mui/x-date-pickers/DatePicker'
import FormLabel from '@mui/material/FormLabel'
import TextField from '@mui/material/TextField'

interface Props {
  label: string,
  value: Date|null,
  onChange: (e: Date|null) => void,
  error?: string,
}

const FormDatePicker = (props: Props) => {
  // TODO: need to skin to follow figma
  return (
    <div className="flex flex-col space-y-2">
      <FormLabel>{props.label}</FormLabel>
      <LocalizationProvider dateAdapter={AdapterMoment}>
          <DatePicker
            value={props.value}
            onChange={props.onChange}
            OpenPickerButtonProps={{ color: 'primary' }}
            renderInput={(params) => (
              <TextField
                {...params}
                size="small"
                fullWidth
                error={props.error != undefined}
                helperText={props.error ?? ''}
                className="smt-textfield"
              />
            )}
          />
        </LocalizationProvider>
    </div>
  )
}

export default FormDatePicker
