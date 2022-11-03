import { List, ListItem, ListItemButton } from "@mui/material"
import route from "ziggy-js"

const SidebarMenu = () => {
  return (
    <List className="w-full h-full bg-primary overflow-hidden">
      <ListItem disablePadding  className="m-9 mb-10">
        <ListItemButton component="a" href={route('dashboard.index')} disableRipple className="flex items-center space-x-4 hover:bg-transparent">
          <div className="text-[44px] text-nuetral-light font-bold">LOGO</div>
        </ListItemButton>
      </ListItem>
      <ListItem disablePadding>
        <ListItemButton component="a" href={route('dashboard.index')} disableRipple className="flex items-center space-x-4 hover:bg-transparent hover:font-bold">
          <div className={`w-3 h-3 rounded-full ${route().current('dashboard.index') ? 'bg-neutral' : 'bg-white'}`}></div>
          <div className={`text-lg ${route().current('dashboard.index') ? 'font-bold': ''}`}>Dashboard</div>
        </ListItemButton>
      </ListItem>
      <ListItem disablePadding>
        <ListItemButton component="a" href={route('teams.index')} disableRipple className="flex items-center space-x-4 hover:bg-transparent hover:font-bold">
          <div className={`w-3 h-3 rounded-full ${route().current('teams.index') ? 'bg-neutral' : 'bg-white'}`}></div>
          <div className={`text-lg ${route().current('teams.index') ? 'font-bold': ''}`}>Team</div>
        </ListItemButton>
      </ListItem>
    </List>
  )
}

export default SidebarMenu
