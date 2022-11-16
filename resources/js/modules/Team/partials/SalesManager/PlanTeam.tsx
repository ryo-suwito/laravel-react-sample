import StaticTable from "@/components/StaticTable"
import { Divider, Grid, MenuItem, Select } from "@mui/material"
import ActivityTable from "../ActivityTable"
import ObjectiveTable from "../ObjectiveTable"
import TotalSalesTable from "../TotalSalesTable"

const PlanTeam = () => {
  return (
    <>
      <Grid container spacing={3}>
        <Grid item md={12}>
          <div className="w-[200px]">
            <Select size="small" value="" displayEmpty fullWidth inputProps={{ className: "bg-gray-200" }}>
              <MenuItem value="">All Sales Reps</MenuItem>
              <MenuItem value="1">Sales Rep 1</MenuItem>
            </Select>
          </div>
        </Grid>
        <Grid item lg={6} md={12}>
          <div className="text-2xl mb-3">Targets (All)</div>
          <TotalSalesTable />
        </Grid>
        <Grid item lg={6} md={12}>
          <div className="text-2xl mb-3">Activity</div>
          <ActivityTable />
        </Grid>
        <Grid item md={12}>
          <div className="text-2xl">Breakdown</div>
        </Grid>
        <Grid item lg={6} md={12}>
          <StaticTable
            columns={[
              { field: 'id', header: '', fieldClassName: 'bg-brand-blue-light border-gray-200', headerClassName: 'font-normal' },
              { field: 'buildings', header: 'Buildings', fieldClassName: 'text-center', headerClassName: 'font-normal' },
              { field: 'industry', header: 'Industry', fieldClassName: 'text-center', headerClassName: 'font-normal' },
              { field: 'automotive', header: 'Automotive', fieldClassName: 'text-center', headerClassName: 'font-normal' },
              { field: 'shipping', header: 'Shipping', fieldClassName: 'text-center', headerClassName: 'font-normal' },
            ]}
            data={[
              { id: 'Sarah', buildings: '$100', industry: '', automotive: '$225', shipping: '' },
              { id: 'Sam', buildings: '', industry: '$50', automotive: '', shipping: '' },
              { id: 'Noah', buildings: '$40', industry: '', automotive: '', shipping: '' },
            ]}
          />
        </Grid>
        <Grid item lg={6} md={12}>
          <StaticTable
            columns={[
              { field: 'id', header: '', fieldClassName: 'bg-brand-blue-light border-gray-200', headerClassName: 'font-normal' },
              { field: 'buildings', header: 'Buildings', fieldClassName: 'text-center', headerClassName: 'font-normal' },
              { field: 'industry', header: 'Industry', fieldClassName: 'text-center', headerClassName: 'font-normal' },
              { field: 'automotive', header: 'Automotive', fieldClassName: 'text-center', headerClassName: 'font-normal' },
              { field: 'shipping', header: 'Shipping', fieldClassName: 'text-center', headerClassName: 'font-normal' },
            ]}
            data={[
              { id: 'Sarah', buildings: '15%', industry: '', automotive: '16%', shipping: '' },
              { id: 'Sam', buildings: '', industry: '20%', automotive: '25%', shipping: '' },
              { id: 'Noah', buildings: '5%', industry: '', automotive: '4%', shipping: '15%' },
            ]}
          />
        </Grid>
        <Grid item md={12}>
          <Divider className="mt-6 mb-3" />
        </Grid>
        <Grid item md={12}>
          <div className="text-2xl">Activities</div>
          <div className="text-lg text-gray-400 mb-3">Activities assigned by Sales Director</div>
          <StaticTable
            columns={[
              { field: 'activity_type', header: 'Activity Type', headerClassName: 'font-normal text-gray-500 bg-gray-100 border-b-gray-400' },
              { field: 'frequency', header: 'Frequency', headerClassName: 'font-normal text-gray-500 bg-gray-100 border-b-gray-400' },
              { field: 'who', header: 'Who', headerClassName: 'font-normal text-gray-500 bg-gray-100 border-b-gray-400' },
              { field: 'quantity_target', header: 'Quantity Target', headerClassName: 'font-normal text-gray-500 bg-gray-100 border-b-gray-400' },
              { field: 'quality_target', header: 'Quality Target', headerClassName: 'font-normal text-gray-500 bg-gray-100 border-b-gray-400' },
            ]}
            data={[
              {
                activity_type: 'Sales Performance Review',
                frequency: 'Monthly',
                who: 'per Rep',
                quality_target: '80%',
                quantity_target: '3',
              },
              {
                activity_type: 'Sales Huddle',
                frequency: 'Fortnightly',
                who: 'Team',
                quality_target: '100%',
                quantity_target: '4',
              },
              {
                activity_type: 'Informal Contact',
                frequency: 'Weekly',
                who: 'per Rep',
                quality_target: '80%',
                quantity_target: '-',
              },
              {
                activity_type: 'Team Meeting',
                frequency: 'Monthly',
                who: 'Team',
                quality_target: '100%',
                quantity_target: '5',
              },
              {
                activity_type: 'Joint visit',
                frequency: 'Bi - Monthly',
                who: 'per Rep',
                quality_target: '90%',
                quantity_target: '5',
              },
            ]}
            borderType="line"
          />
        </Grid>
        <Grid item md={12}>
          <div className="text-2xl mb-3">Activities to support team</div>
          <StaticTable
            columns={[
              { field: 'who', header: 'Who', headerClassName: 'font-normal text-gray-500 bg-gray-100 border-b-gray-400' },
              { field: 'type', header: 'Type', headerClassName: 'font-normal text-gray-500 bg-gray-100 border-b-gray-400' },
              { field: 'object', header: 'Objective', headerClassName: 'font-normal text-gray-500 bg-gray-100 border-b-gray-400' },
              { field: 'action', header: 'Development Action', headerClassName: 'font-normal text-gray-500 bg-gray-100 border-b-gray-400' },
              { field: 'status', header: 'Status', headerClassName: 'font-normal text-gray-500 bg-gray-100 border-b-gray-400' },
              { field: 'due_date', header: 'Due Date', headerClassName: 'font-normal text-gray-500 bg-gray-100 border-b-gray-400' },
            ]}
            data={[
              {
                who: 'Sarah',
                type: 'Competence',
                object: 'Become knowledgeable in the shipbuilding segment',
                action: 'Make at least 5 joint visits with Sarah.  ',
                status: 'Late',
                due_date: 'January 01, 2022',
              },
              {
                who: 'Sam',
                type: 'Competence',
                object: 'Become knowledgeable in the industry segment',
                action: 'Make at least 5 joint visits with Sam.  ',
                status: 'on track',
                due_date: 'January 01, 2022',
              },
              {
                who: 'Noah',
                type: 'Energy',
                object: 'Become motivated to increase sales and activity ..',
                action: 'Get leads from marketing. Train ..',
                status: 'on track',
                due_date: 'January 01, 2022',
              },
              {
                who: 'Sam',
                type: 'Energy',
                object: 'Become knowledgeable in the industry segment',
                action: 'Make at least 5 joint visits with Noah.',
                status: 'on track',
                due_date: 'January 01, 2022',
              },
            ]}
            borderType="line"
          />
        </Grid>
        <Grid item md={12}>
          <div className="text-2xl mb-3">Objective</div>
          <ObjectiveTable />
        </Grid>
      </Grid>
    </>
  )
}

export default PlanTeam
