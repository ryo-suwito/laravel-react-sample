import { Page, PageProps } from "@inertiajs/inertia"
import { usePage } from "@inertiajs/inertia-react"
import { AccountCircle, Logout } from "@mui/icons-material"
import { Menu, Toolbar } from "@mui/material"
import { MouseEvent, useState } from "react"
import route from "ziggy-js"

interface Props extends PageProps {
  auth_user: {
    id: number,
    name: string,
    email: string,
    role_name: string
  }
}

type IProps = Page<Props>

const TopNav = () => {
  const { auth_user } = usePage<IProps>().props

  const [anchorEl, setAnchorEl] = useState<HTMLElement|null>(null)
  const open = Boolean(anchorEl)
  const handleClick = (event: MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget)
  }
  const handleClose = () => setAnchorEl(null)

  return (
    <Toolbar className="bg-transparent text-neutral flex justify-end space-x-7 -mr-4">
      <div className="group select-none cursor-pointer flex items-center justify-start space-x-4">
        <div className="w-5 h-5 rounded-full bg-gray-300 group-hover:bg-primary"></div>
        <div className="text-lg group-hover:text-primary">Notifications</div>
      </div>
      <div
        className="group select-none cursor-pointer flex items-center space-x-3"
        aria-controls={open ? 'profile-menu' : undefined}
        aria-haspopup="true"
        aria-expanded={open ? 'true' : undefined}
        onClick={handleClick}
      >
        <div className="w-10 h-10 bg-gray-400 rounded-lg text-white group-hover:bg-primary flex items-center justify-center">
          <AccountCircle color="inherit" />
        </div>
        <div className="w-36 flex flex-col -space-y-0.5">
          <div className="w-full text-lg font-semibold truncate text-ellipsis overflow-hidden group-hover:text-primary">
            {auth_user.name ?? 'Username'}
          </div>
          <div className="w-full text-sm font-light truncate text-ellipsis overflow-hidden group-hover:text-info">
            {auth_user.role_name ?? 'Role Name'}
          </div>
        </div>
      </div>
      <Menu
        anchorEl={anchorEl}
        id="profile-menu"
        open={open}
        onClose={handleClose}
        onClick={handleClose}
        PaperProps={{
          elevation: 0,
          className: 'w-48 mt-2 px-4 py-1 shadow-md bg-gray-200 overflow-visible',
        }}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
      >
        <a href={route('logout')} className="flex items-center space-x-4">
          <Logout className="w-4 h-4" />
          <div>{'Logout'}</div>
        </a>
      </Menu>
    </Toolbar>
  )
}

export default TopNav
