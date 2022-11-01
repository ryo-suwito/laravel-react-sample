import { Drawer, List, ListItem, ListItemButton, AppBar, Toolbar } from '@mui/material'

const Index = () => {
  // const colors = [
  //   'red',
  //   'red-light',
  //   'neutral',
  //   'neutral-light',
  // ]
  return (
    <div className="flex">
      <Drawer variant="persistent" anchor="left" open={true} className="w-[250px] h-full bg-neutral-light" sx={{ border: 0 }}>
        <List className="w-[250px] h-full bg-neutral-light">
          <ListItem disablePadding  className="m-9 mb-10">
            <ListItemButton className="flex items-center space-x-4 hover:bg-neutral-light">
              <div className="text-[44px] font-bold">LOGO</div>
            </ListItemButton>
          </ListItem>
          <ListItem disablePadding>
            <ListItemButton disableRipple className="flex items-center space-x-4 hover:bg-transparent hover:font-bold">
              <div className="w-3 h-3 rounded-full bg-neutral"></div>
              <div className="text-lg font-bold">Dashboard</div>
            </ListItemButton>
          </ListItem>
          <ListItem disablePadding>
            <ListItemButton disableRipple className="flex items-center space-x-4 hover:bg-transparent hover:font-bold">
              <div className="w-3 h-3 rounded-full bg-neutral"></div>
              <div className="text-lg">Team</div>
            </ListItemButton>
          </ListItem>
        </List>
      </Drawer>

      <main className="grow p-4 space-y-4">
        <AppBar elevation={0} sx={{ width: 'calc(100% - 250px)', marginLeft: '250px' }}>
          <Toolbar className="bg-white text-neutral flex justify-end">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gray-300 rounded-lg"></div>
              <div className="grow flex flex-col">
                <div className="text-lg font-semibold">Username</div>
                <div className="text-sm font-light">Sales Director</div>
              </div>
            </div>
          </Toolbar>
        </AppBar>

        <div className="pt-10">
          <div className="-mt-4 ml-9 text-[40px] font-bold">Dashboard</div>
          {/* <div className="flex items-center justify-between">
            <div className="text-xl">Test</div>
            <Button className="bg-red-300">Test</Button>
          </div>
          <div className="flex flex-col space-y-2">
            <input type="text" className="rounded border border-gray-400 focus:border-blue-200" />
            <TextField variant="outlined" />
          </div>
          <div className="space-y-2">
            <div className="w-full h-10 border border-black bg-red"></div>
            <div className="w-full h-10 border border-black bg-red-light"></div>
            <div className="w-full h-10 border border-black bg-brown"></div>
            <div className="w-full h-10 border border-black bg-brown-light"></div>
            <div className="w-full h-10 border border-black bg-yellow"></div>
            <div className="w-full h-10 border border-black bg-yellow-light"></div>
            <div className="w-full h-10 border border-black bg-teal"></div>
            <div className="w-full h-10 border border-black bg-teal-light"></div>
            <div className="w-full h-10 border border-black bg-blue"></div>
            <div className="w-full h-10 border border-black bg-blue-light"></div>
            <div className="w-full h-10 border border-black bg-purple"></div>
            <div className="w-full h-10 border border-black bg-purple-light"></div>
            <div className="w-full h-10 border border-black bg-neutral"></div>
            <div className="w-full h-10 border border-black bg-neutral-light"></div>
            {colors.map(color => (
              <Chip key={color} label="Test chip" className={`bg-${color}`} />
            ))}
          </div> */}
        </div>
      </main>
    </div>
  )
}

export default Index
