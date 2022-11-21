import { Drawer, AppBar, Box } from '@mui/material'
import { ReactElement } from 'react'
import SidebarMenu from './partials/SidebarMenu'
import TopNav from './partials/TopNav'

interface Props {
  children: ReactElement,
  theme: string|null,
}

const DefaultLayout = (props: Props) => {
  return (
    <div className={props.theme ?? ''}>
      <div className="w-full flex h-full bg-main-bg text-main-fg">
        <Drawer variant="persistent" anchor="left" open={true}
          className="border-box w-[248px] h-full overflow-hidden border-0"
          PaperProps={{ className: 'border-box w-[248px] h-full overflow-hidden border-0' }}
        >
          <SidebarMenu />
        </Drawer>

        <Box component="main" className="border-box w-[calc(100%-248px)] space-y-4 overflow-hidden">
          <AppBar elevation={0} className="bg-transparent">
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
