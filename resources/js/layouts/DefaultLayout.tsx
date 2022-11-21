import { Drawer, AppBar, Box } from '@mui/material'
import { ReactElement } from 'react'
import SidebarMenu from './partials/SidebarMenu'
import TopNav from './partials/TopNav'

interface Props {
  children: ReactElement,
  theme: string,
}

const DefaultLayout = (props: Props) => {
  return (
    <div className={props.theme}>
      <div className="w-full flex h-full bg-main-bg text-main-fg">
        <Drawer variant="persistent" anchor="left" open={true} className="w-[230px] h-full overflow-hidden" sx={{ border: 0 }}>
          <SidebarMenu />
        </Drawer>

        <Box component="main" className="grow space-y-4">
          <AppBar elevation={0} sx={{ width: 'calc(100% - 230px)', marginLeft: '230px', backgroundColor: 'transparent' }}>
            <TopNav />
          </AppBar>

          <div role="screen-content" className="pt-[60px]">
            {props.children}
          </div>
        </Box>
      </div>
    </div>
  )
}

export default DefaultLayout
