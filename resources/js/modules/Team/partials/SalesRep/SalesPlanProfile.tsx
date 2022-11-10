import { Grid } from "@mui/material"
import ActivityTable from "../ActivityTable"
import ObjectiveTable from "../ObjectiveTable"
import TotalSalesTable from "../TotalSalesTable"

const SalesPlanProfile = () => {
  // NOTE: if no key difference from SM SalesPlanProfile, can fuse to one component
  return (
    <>
      <Grid container spacing={3}>
        <Grid item md={6}>
          <div className="text-2xl mb-3">Results</div>
          <TotalSalesTable />
        </Grid>
        <Grid item md={6}>
          <div className="text-2xl mb-3">Activity</div>
          <ActivityTable />
        </Grid>
        <Grid item md={12}>
          <div className="text-2xl mb-3">Objective</div>
          <ObjectiveTable />
        </Grid>
      </Grid>
    </>
  )
}

export default SalesPlanProfile
