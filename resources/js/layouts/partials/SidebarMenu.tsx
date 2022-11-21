import { Permission } from "@/enums";
import { AuthUser } from "@/types";
import { Page, PageProps } from "@inertiajs/inertia";
import { usePage } from "@inertiajs/inertia-react";
import { List, ListItem, ListItemButton } from "@mui/material";
import route from "ziggy-js";

interface Props extends PageProps {
  auth_user: AuthUser
}

const SidebarMenu = () => {
  const { auth_user } = usePage<Page<Props>>().props

  return (
    <List className="w-full h-full bg-primary text-main-fg overflow-hidden">
      <ListItem disablePadding className="m-9 mb-10">
        <ListItemButton
          component="a"
          href={route("dashboard.index")}
          disableRipple
          className="flex items-center space-x-4 hover:bg-transparent"
        >
          <div className="text-[44px] text-nuetral-light font-bold">LOGO</div>
        </ListItemButton>
      </ListItem>
      <ListItem disablePadding>
        <ListItemButton
          component="a"
          href={route("dashboard.index")}
          disableRipple
          className="flex items-center space-x-4 hover:bg-transparent hover:font-bold"
        >
          <div
            className={`w-3 h-3 rounded-full ${route().current("dashboard.index") ? "bg-main-fg" : "bg-main-bg"}`}
          ></div>
          <div
            className={`text-lg ${route().current("dashboard.index") ? "font-bold" : ""}`}
          >
            Dashboard
          </div>
        </ListItemButton>
      </ListItem>
      {auth_user.can[Permission.LIST_USERS] && <ListItem disablePadding>
        <ListItemButton
          component="a"
          href={route("teams.index")}
          disableRipple
          className="flex items-center space-x-4 hover:bg-transparent hover:font-bold"
        >
          <div
            className={`w-3 h-3 rounded-full ${route().current("teams.*") ? "bg-main-fg" : "bg-main-bg"}`}
          ></div>
          <div
            className={`text-lg ${route().current("teams.*") ? "font-bold" : ""}`}
          >
            Team
          </div>
        </ListItemButton>
      </ListItem>}
    </List>
  );
};

export default SidebarMenu;
