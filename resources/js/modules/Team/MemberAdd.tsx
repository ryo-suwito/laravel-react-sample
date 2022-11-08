import Header from "@/components/Header"
import { Errors } from "@inertiajs/inertia"
import { useForm } from "@inertiajs/inertia-react"
import {
  Button, FormHelperText, FormLabel, Grid, MenuItem, Select,
  // Autocomplete, TextField,
} from "@mui/material"
import { useEffect, useState } from "react"
import toast from "react-hot-toast"
import route from "ziggy-js"

const MemberAdd = (props) => {
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [lineManagerId, setLineManagerId] = useState('')
  const [roleId, setRoleId] = useState('')
  const [about, setAbout] = useState('')

  const [submit, setSubmit] = useState(false)
  const form = useForm()
  const { processing, errors } = form
  const handleSubmit = (e) => {
    e.preventDefault()
    const formData = {
      first_name: firstName,
      last_name: lastName,
      email: email,
      line_manager: lineManagerId,
      role: roleId,
      about: about,
    }
    form.setData(formData)
    setSubmit(true)
  }
  useEffect(() => {
    if (!submit) {
      return
    }

    const onError = (_errors: Errors) => {
      if (!_errors != null) {
        toast.error('Please review and update or remove all the invalid fields before submitting')
      }
    }
    const onSuccess = (page) => {
      if (page.props?.flash?.message) {
        toast.success(page.props?.flash?.message)
      } else if (page.props?.flash?.error) {
        toast.error(page.props?.flash?.error)
      }
    }
    const options = {
      preserveScroll: true,
      onError: onError,
      onSuccess: onSuccess,
    }
    form.post(route('teams.member.save'), options)
    setSubmit(false)
  }, [form, submit])

  return (
    <>
      <Header
        title={<div className="text-[31px] font-bold">{'Add Member'}</div>}
        backUrl={route('teams.index')}
      />
      <div className="mx-8 mt-10 mb-5 space-y-5">
        <form noValidate onSubmit={handleSubmit} className="max-w-xl">
          <Grid container spacing={3}>
            <Grid item md={12}>
              <div className="w-32 h-32 bg-gray-200 rounded-2xl relative">
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-main-fg rounded-full"></div>
              </div>
            </Grid>
            <Grid item md={6} xs={12}>
              <div className="flex flex-col space-y-2">
                <FormLabel>First name</FormLabel>
                <input className={`px-4 py-2 bg-gray-200 rounded-md border-2 border-${errors.first_name ? 'error':'transparent'}`}
                  placeholder="Enter first name"
                  value={firstName}
                  onChange={e => setFirstName(e.target.value)}
                />
                {errors.first_name ? <FormHelperText error>{errors.first_name}</FormHelperText> : undefined}
              </div>
            </Grid>
            <Grid item md={6} xs={12}>
              <div className="flex flex-col space-y-2">
                <FormLabel>Last name</FormLabel>
                <input className={`px-4 py-2 bg-gray-200 rounded-md border-2 border-${errors.last_name ? 'error':'transparent'}`}
                  placeholder="Enter last name"
                  value={lastName}
                  onChange={e => setLastName(e.target.value)}
                />
                {errors.last_name ? <FormHelperText error>{errors.last_name}</FormHelperText> : undefined}
              </div>
            </Grid>
            <Grid item md={12} xs={12}>
              <div className="flex flex-col space-y-2">
                <FormLabel>Email</FormLabel>
                <input className={`px-4 py-2 bg-gray-200 rounded-md border-2 border-${errors.email ? 'error':'transparent'}`}
                  placeholder="Enter email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                />
                {errors.email ? <FormHelperText error>{errors.email}</FormHelperText> : undefined}
              </div>
            </Grid>
            <Grid item md={6} xs={12}>
              <div className="flex flex-col space-y-2">
                <FormLabel>Line Manager</FormLabel>
                {/* <Autocomplete
                  className="no-border"
                  options={props.lineManagers}
                  autoHighlight
                  getOptionLabel={(option) => option.name}
                  renderOption={(props, option) => (
                    <li {...props}>
                      {option.name}
                    </li>
                  )}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                    />
                  )}
                /> */}
                <Select size="small" displayEmpty fullWidth
                  className={`${errors.line_manager ? 'border-error' : 'no-border'}`}
                  inputProps={{ className: `bg-gray-200 rounded-md` }}
                  value={lineManagerId}
                  onChange={e => setLineManagerId(e.target.value)}
                >
                  <MenuItem disabled value="">Select line manager</MenuItem>
                  {props.lineManagers.map(row => <MenuItem key={row.id} value={row.id}>{row.name}</MenuItem>)}
                </Select>
                {errors.line_manager ? <FormHelperText error>{errors.line_manager}</FormHelperText> : undefined}
              </div>
            </Grid>
            <Grid item md={6}></Grid>
            <Grid item md={6} xs={12}>
              <div className="flex flex-col space-y-2">
                <FormLabel>Organisation role</FormLabel>
                <Select size="small" displayEmpty fullWidth
                  className={`${errors.role ? 'border-error' : 'no-border'}`}
                  inputProps={{ className: `bg-gray-200 rounded-md` }}
                  value={roleId}
                  onChange={e => setRoleId(e.target.value)}
                >
                  <MenuItem disabled value="">Select role</MenuItem>
                  {props.roles.map(row => <MenuItem key={row.id} value={row.id}>{row.name}</MenuItem>)}
                </Select>
                {errors.role ? <FormHelperText error>{errors.role}</FormHelperText> : undefined}
              </div>
            </Grid>
            <Grid item md={6}></Grid>
            <Grid item md={12} xs={12}>
              <div className="flex flex-col space-y-2">
                <FormLabel>About</FormLabel>
                <textarea className={`px-4 py-2 bg-gray-200 rounded-md border-0 ${errors.about ?'ring-2 ring-error':''} focus:ring-2 focus:ring-black`}
                  rows={2}
                  placeholder="Enter something about this member..."
                  value={about}
                  onChange={e => setAbout(e.target.value)}
                ></textarea>
                {errors.about ? <FormHelperText error>{errors.about}</FormHelperText> : undefined}
              </div>
            </Grid>
            <Grid item md={12} xs={12} className="flex items-center justify-start space-x-4 mb-4">
              <Button className="w-30 bg-secondary rounded-lg px-6 py-2.5 text-white hover:bg-secondary">
                {'Cancel'}
              </Button>
              <Button type="submit"
                className="w-30 bg-primary rounded-lg px-6 py-2.5 text-white hover:bg-primary"
                disabled={processing}
              >
                {processing ? 'Saving...' : 'Save'}
              </Button>
            </Grid>
          </Grid>
        </form>
      </div>
    </>
  )
}

export default MemberAdd
