import Header from "@/components/Header"
import { Inertia } from "@inertiajs/inertia"
import { Button, Grid } from "@mui/material"
import route from "ziggy-js"
import SalesTemplateTabs from "./partials/SalesTemplateTabs"

const Index = (_props) => {
  return (
    <>
      <Header
        title="Sales Plan Configuration"
      />
      <div className="w-full">
        <SalesTemplateTabs active="templates" />
        <div className="px-8 py-10">
          <Grid container spacing={3}>
            <Grid item md={9}>
              <div className="h-[calc(100vh-260px)] border border-gray-200 rounded-lg px-8 py-6 flex flex-col items-center justify-center space-y-2">
                <div className="text-[30px] text-black">{'Sales Plan Template'}</div>
                <div className="text-xl text-black">{"You haven't any sales plan template, you can create sales plan template here"}</div>
                <div className="pt-5 flex flex-row items-center justify-center space-x-6">
                  <div>
                    <Button className="w-full bg-primary rounded-lg px-6 py-2.5 text-main-bg hover:bg-primary"
                      onClick={() => Inertia.visit(route('sales-templates.create'))}
                    >
                      {'Create new Sales Plan template'}
                    </Button>
                  </div>
                </div>
              </div>
            </Grid>
            <Grid item md={3}>
              <div className="h-[calc(100vh-260px)] border border-gray-200 rounded-lg px-8 py-6">
                <Grid container spacing={3}>
                  <Grid item md={12}>
                    <div className="text-xl font-semibold">What is RACE Plan Template?</div>
                  </Grid>
                  <Grid item md={12}>
                    <div className="text-gray-400">
                      {'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Orci placerat quis lobortis commodo, placerat massa tellus. Risus ornare lobortis dolor diam quis commodo ultrices. Eget donec risus ultrices erat nulla. Malesuada consequat nunc nunc aliquam tellus ante non. Diam sollicitudin morbi odio non. Elit pulvinar posuere diam elementum commodo, aenean ultrices erat risus. Velit est duis amet sit ante et, ut. Scelerisque felis risus condimentum donec. Facilisis porttitor nunc, in consectetur. Viverra fringilla tellus eu sed amet tincidunt.'}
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

export default Index
