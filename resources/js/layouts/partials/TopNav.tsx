import { AccountCircle } from "@mui/icons-material"
import { Toolbar } from "@mui/material"

const TopNav = () => {
  return (
    <Toolbar className="bg-white text-neutral flex justify-end space-x-7">
      <div className="group select-none cursor-pointer flex items-center justify-start space-x-4">
        <div className="w-5 h-5 rounded-full bg-gray-300 group-hover:bg-primary"></div>
        <div className="text-lg group-hover:text-blue">Notifications</div>
      </div>
      <div className="group select-none cursor-pointer flex items-center space-x-3">
        <div className="w-10 h-10 bg-gray-400 rounded-lg text-white group-hover:bg-primary flex items-center justify-center">
          <AccountCircle color="inherit" />
        </div>
        <div className="grow flex flex-col -space-y-0.5">
          <div className="text-lg font-semibold group-hover:text-primary">Username</div>
          <div className="text-sm font-light group-hover:text-info">Sales Director</div>
        </div>
      </div>
    </Toolbar>
  )
}

export default TopNav
