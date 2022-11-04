import Header from "@/components/Header"
import { Select, MenuItem } from "@mui/material"

const Index = (props) => {
  return (
    <>
      <Header
        header={'Dashboard'}
        endHeader={(
          <div className="w-[300px] ml-32">
            <Select size="small" value="" displayEmpty fullWidth className="no-border" inputProps={{ className: "bg-gray-200" }}>
              <MenuItem value="">This month</MenuItem>
              <MenuItem value="next">Next month</MenuItem>
            </Select>
          </div>
        )}
      />
      <div className="mx-8 my-5 space-y-5">
        <div className="flex items-center space-x-5">
          <div className="w-2/5 h-[150px] bg-gray-300 rounded-2xl"></div>
          <div className="w-1/5 h-[150px] bg-gray-300 rounded-2xl"></div>
          <div className="w-2/5 h-[150px] bg-gray-300 rounded-2xl"></div>
        </div>
        <div className="flex items-center space-x-5">
          <div className="w-1/2 h-[459px] bg-gray-300 rounded-2xl"></div>
          <div className="w-1/2 h-[459px] bg-gray-300 rounded-2xl"></div>
        </div>
      </div>
    </>
  )
}

export default Index
