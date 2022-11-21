import Header from "@/components/Header"
import TabPills from "@/components/TabPills"
import { Grid } from "@mui/material"
import route from "ziggy-js"
import { useState, } from "react"
import MemberTabs from "./partials/MemberTabs"
import SMSalesPlanTeam from "./partials/SalesManager/SalesPlanTeam"
import SMSalesPlanProfile from "./partials/SalesManager/SalesPlanProfile"
import SRSalesPlanProfile from "./partials/SalesRep/SalesPlanProfile"

const MemberSalesPlan = ({ personal_info }) => {
  const [activeTab, setActiveTab] = useState('team')

  return (
    <>
      <Header
        title={(
          <div className="flex items-center justify-start space-x-4">
            <div className="w-11 h-11 bg-gray-200 rounded-lg"></div>
            <div className="text-[31px] font-bold">{personal_info.name}</div>
            <div className="pl-2 pt-1">{personal_info.role}</div>
          </div>
        )}
        backUrl={route('teams.index')}
      />
      <div className="w-full overflow-hidden">
        <MemberTabs active="sales_plan" personal_info={personal_info} />
        <div className="mx-11 mb-4">
          <Grid container spacing={3}>
            <Grid item md={12} className="transition duration-150 ease space-y-8">
              {personal_info.is_sales_manager ? (
                <>
                  <div className="flex items-center justify-start space-x-6">
                    <div className="text-2xl">Sales Plan</div>
                    <div>
                      <TabPills tabs={{'team': 'Team', 'profile': 'Profile'}} onSelect={(tab) => setActiveTab(tab)} />
                    </div>
                  </div>
                  <div>
                    {activeTab == 'team' ? <SMSalesPlanTeam  /> : <SMSalesPlanProfile />}
                  </div>
                </>
              ) : undefined}
              {personal_info.is_sales_rep ? (<SRSalesPlanProfile />) : undefined}
            </Grid>
          </Grid>
        </div>
      </div>
    </>
  )
}

export default MemberSalesPlan
