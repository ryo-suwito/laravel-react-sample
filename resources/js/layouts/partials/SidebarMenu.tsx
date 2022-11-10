import { Page, PageProps } from "@inertiajs/inertia";
import { usePage } from "@inertiajs/inertia-react";
import { List, ListItem, ListItemButton } from "@mui/material";
import route from "ziggy-js";

interface Props extends PageProps {
  // auth_user: AuthUser,
  menu_items: {
    id: string,
    active: boolean,
    url: string,
  }[],
}

const SidebarMenu = () => {
  const { menu_items } = usePage<Page<Props>>().props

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
      {menu_items.map(menu => (<ListItem key={menu.id} disablePadding>
        <ListItemButton
          component="a"
          href={menu.url}
          disableRipple
          className={`flex items-center space-x-4 rounded-lg`}
        >
          <div className={[
            'w-3 h-3 rounded-full',
            menu.active ? 'bg-main-fg' : 'bg-main-bg'
          ].join(' ')}></div>
          <div className={`text-lg ${menu.active ? 'font-bold' : ''}`}>
            {menu.id}
          </div>
        </ListItemButton>
      </ListItem>))}
    </List>
  );
};

export default SidebarMenu;
