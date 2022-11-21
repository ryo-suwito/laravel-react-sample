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
      <div className="w-full flex h-full bg-transparent text-main-fg">
        <Drawer variant="persistent" anchor="left" open={true} className="w-[230px] h-full overflow-hidden border-0 bg-transparent" >
          <SidebarMenu />
        </Drawer>

        <Box component="main" className="grow space-y-4">
          <AppBar elevation={0} className={`bg-transparent w-[calc(100% - 230px)] ml-[230px]`}>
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
