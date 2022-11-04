import { Drawer, AppBar, IconButton, Box } from '@mui/material'
import { ArrowBack } from '@mui/icons-material'
import { ReactElement } from 'react'
import SidebarMenu from './partials/SidebarMenu'
import TopNav from './partials/TopNav'

interface Props {
  children: ReactElement,
  headerText?: string,
  endHeader?: ReactElement,
  backUrl?: string,
  user: { id: number, name: string, email: string },
}

const DefaultLayout = (props: Props) => {


  return (
    <div className="flex h-screen">
      <Drawer variant="persistent" anchor="left" open={true} className="w-[230px] h-full bg-neutral-light overflow-hidden" sx={{ border: 0 }}>
        <SidebarMenu />
      </Drawer>

      <Box component="main" className="grow space-y-4">
        <AppBar elevation={0} sx={{ width: 'calc(100% - 230px)', marginLeft: '230px' }}>
          <TopNav user={props.user} />
        </AppBar>

        <div className="pt-14">
          {/* header section */}
          <div className="-mt-4 mx-8 flex items-center justify-start">
            {props.backUrl ? <div>
              <IconButton component="a" href={props.backUrl ?? '#'}>
                <ArrowBack />
              </IconButton>
            </div> : undefined}
            <div className="text-[40px] text-neutral font-bold">{props.headerText ?? 'Header title'}</div>

            {/* additional header */}
            {props.endHeader ?? undefined}
          </div>

          <div role="screen-content">
            {props.children}
          </div>
        </div>
      </Box>
    </div>
  )
}

export default DefaultLayout
