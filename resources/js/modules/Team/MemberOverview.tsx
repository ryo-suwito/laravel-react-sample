import Header from "@/components/Header"
import { FormLabel, Grid } from "@mui/material"
import route from "ziggy-js"
import MemberTabs from "./partials/MemberTabs"

const MemberOverview = (props) => {
  return (
    <>
      <Header
        title={(
          <div className="flex items-center justify-start space-x-4">
            <div className="w-11 h-11 bg-gray-200 rounded-lg"></div>
            <div className="text-[31px] font-bold">{props.personal_info.name}</div>
            <div className="pl-2 pt-1">{props.personal_info.role}</div>
          </div>
        )}
        backUrl={route('teams.index')}
      />
      <div className="w-full">
        <MemberTabs active="overview" personal_info={props.personal_info} />
        <div className="px-10 pb-4">
          <Grid container spacing={3}>
            <Grid item md={8}>
              <Grid container spacing={3}>
                <Grid item md={12} className="space-y-2">
                  <div className="text-xl font-semibold">Personal Information</div>
                  <div className="w-20 h-20 bg-gray-200 rounded-lg"></div>
                </Grid>
                <Grid item md={3}>
                  <FormLabel>First name</FormLabel>
                  <div className="font-medium">{props.personal_info.first_name}</div>
                </Grid>
                <Grid item md={3}>
                  <FormLabel>Last name</FormLabel>
                  <div className="font-medium">{props.personal_info.last_name}</div>
                </Grid>
                <Grid item md={4}></Grid>

                <Grid item md={3}>
                  <FormLabel>Status</FormLabel>
                  <div className="font-medium flex items-center space-x-2">
                    <div className="w-4 h-4 rounded-full bg-gray-200"></div>
                    <div>{props.personal_info.status}</div>
                  </div>
                </Grid>
                <Grid item md={3}>
                  <FormLabel>Last Seen</FormLabel>
                  <div className="font-medium">{props.personal_info.last_seen}</div>
                </Grid>
                <Grid item md={4}></Grid>

                <Grid item md={12}>
                  <FormLabel>Email</FormLabel>
                  <div className="font-medium">{props.personal_info.email}</div>
                </Grid>
                <Grid item md={12}>
                  <FormLabel>Line Manager</FormLabel>
                  <div className="font-medium">{props.personal_info.line_manager}</div>
                </Grid>
                <Grid item md={12}>
                  <FormLabel>Role</FormLabel>
                  <div className="font-medium">{props.personal_info.role}</div>
                </Grid>
                <Grid item md={12}>
                  <FormLabel>About</FormLabel>
                  <div className="font-medium">{props.personal_info.about}</div>
                </Grid>
              </Grid>
            </Grid>
            <Grid item md={4}>
              <div className="border border-gray-200 rounded-lg px-8 py-6">
                <Grid container spacing={3}>
                  <Grid item md={12}>
                    <div className="text-xl font-semibold">Recent Activity</div>
                  </Grid>
                  <Grid item md={12}>
                    <FormLabel>Type of Activity</FormLabel>
                    <div className="font-medium">{props.recent_activity.activity_plan}</div>
                  </Grid>
                  <Grid item md={12}>
                    <FormLabel>Date</FormLabel>
                    <div className="font-medium">{props.recent_activity.date}</div>
                  </Grid>
                  <Grid item md={12}>
                    <FormLabel>Documents</FormLabel>
                    <div className="space-y-0.5">
                      {props.recent_activity.documents.map(document => <div key={document} className="font-medium">{document}</div>)}
                    </div>
                  </Grid>
                </Grid>
              </div>
            </Grid>
          </Grid>
        </div>
      </div>
    </>
  )
}

export default MemberOverview
