import GuestLayout from "@/layouts/GuestLayout"
import { ArrowForward } from "@mui/icons-material"
import { Alert } from "@mui/material"
import route from "ziggy-js"

const Index = (props) => {
  return (
    <div className="max-w-md mx-auto">
      <div className="h-screen flex flex-col items-center justify-center space-y-2">
        {props.flash.error ? <div className="w-full">
          <Alert severity="error">{props.flash.error}</Alert>
        </div> : undefined}
        <div className="w-full h-[420px] rounded-xl shadow-xl flex flex-col items-center justify-center space-y-8 p-8">
          <div className="text-center text-4xl font-bold text-primary">Sales Management Toolbox</div>
          <a className="bg-secondary rounded-full text-white font-semibold px-6 py-2 space-x-2 hover:shadow-lg" href={route('sso.login')}>
            <span>Login via Microsoft</span>
            <ArrowForward className="w-6 h-6" />
          </a>
        </div>
      </div>
    </div>
  )
}

Index.layout = page => <GuestLayout children={page} />

export default Index
