import { Permission } from "@/enums";
import { AuthUser } from "@/types";
import { Page, PageProps } from "@inertiajs/inertia";
import { usePage } from "@inertiajs/inertia-react";
import { List, ListItem, ListItemButton } from "@mui/material";
import route from "ziggy-js";

interface Props extends PageProps {
  auth_user: AuthUser,
}

type MenuItem = {
  id: string,
  active: boolean,
  url: string,
}

const SidebarMenu = () => {
  const { auth_user } = usePage<Page<Props>>().props
  let menu_items: MenuItem[] = [
    {
      id: 'Dashboard',
      active: route().current('dashboard.index'),
      url: route('dashboard.index'),
    },
  ]

  if (auth_user.can[Permission.LIST_USERS]) {
    menu_items.push({
      id: 'Teams',
      active: route().current('teams.*'),
      url: route('teams.index')
    })
  }

  if (auth_user.can[Permission.MANAGE_SALES_TEMPLATE] || true) {
    menu_items.push({
      id: 'Sales Plan',
      active: route().current('plans.*') || route().current('templates.*'),
      url: route('plans.index')
    })
  }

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
      {menu_items.map(menu => (<ListItem key={menu.id} disablePadding className="transition duration-150 ease-in-out">
        <ListItemButton
          component="a"
          href={menu.url}
          disableRipple
          className={`flex items-center space-x-4 rounded-lg text-gray-800 hover:text-main-fg`}
        >
          <div className={[
            'w-3 h-3 rounded-full',
            menu.active ? 'bg-main-fg' : 'bg-main-bg'
          ].join(' ')}></div>
          <div className={`text-lg ${menu.active ? 'text-main-fg font-bold' : ''}`}>
            {menu.id}
          </div>
        </ListItemButton>
      </ListItem>))}
    </List>
  );
};

export default SidebarMenu;
