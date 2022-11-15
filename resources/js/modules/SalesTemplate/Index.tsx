import ConfirmDeleteDialog from "@/components/ConfirmDeleteDialog"
import Header from "@/components/Header"
import useConfirmDeletes from "@/hooks/useConfirmDeletes"
import { Inertia } from "@inertiajs/inertia"
import { Add } from "@mui/icons-material"
import { Button, Grid } from "@mui/material"
import { useState } from "react"
import route from "ziggy-js"
import SalesTemplateTabs from "./partials/SalesTemplateTabs"

type SalesTemplateData = {
  id: number,
  name: string,
}
interface Props {
  sales_templates: SalesTemplateData[],
}

const Index = (props: Props) => {
  const {
    deleteOpen,
    isDeleting,
    recordToDelete: record,
    confirmDelete,
    cancelDelete,
    confirmedDelete,
  } = useConfirmDeletes({ routeName: 'sales-templates.destroy' })

  return (
    <>
      <Header
        title="Sales Plan Configuration"
      />
      <div className="w-full">
        <SalesTemplateTabs active="templates" />
        <div className="px-8 py-6">
          {props.sales_templates.length == 0  ? <Grid container spacing={3}>
            <Grid item md={9}>
              <div className="min-h-[calc(100vh-215px)] border border-gray-200 rounded-lg px-8 py-6 flex flex-col items-center justify-center space-y-2">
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
              <div className="min-h-[calc(100vh-215px)] border border-gray-200 rounded-lg px-8 py-6">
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
          </Grid> : (
            <>
              <div className="flex items-center justify-start space-x-4">
                <div className="text-2xl font-medium">Sales Plan Templates</div>
                <div>
                  <Button
                    onClick={() => Inertia.visit(route('sales-templates.create'))}
                    className="w-full bg-primary rounded-lg px-4 py-2 text-white opacity-90 hover:bg-primary hover:opacity-100"
                  >
                    {'Create New Template'}
                  </Button>
                </div>
              </div>
              <Grid container spacing={1.5} className="mt-2">
                {props.sales_templates.map(row => (
                  <Grid key={row.id} item md={12}>
                    <div className="cursor-pointer rounded-lg border border-gray-200 px-6 py-2.5 flex items-center justify-between space-x-4">
                      <div className="grow text-2xl font-medium truncate text-ellipsis">{row.name}</div>
                      <div className="flex items-center justify-end space-x-4">
                        <Button
                          onClick={() => Inertia.visit(route('sales-templates.create'))}
                          className="w-36 bg-success rounded-lg px-4 py-2 text-white text-center transition duration-150 ease-in-out opacity-90 hover:bg-success hover:opacity-100"
                        >
                          {'Make Sales Plan'}
                        </Button>
                        <button
                          className="px-4 py-2 text-error flex items-center justify-start space-x-2 opacity-90 hover:opacity-100"
                          onClick={(e) => confirmDelete(e, row)}
                        >
                          <div className="w-3 h-3 rounded-full bg-error"></div>
                          <div>Delete</div>
                        </button>
                      </div>
                    </div>
                  </Grid>
                ))}
              </Grid>
            </>
          )}
        </div>
      </div>

      <ConfirmDeleteDialog
        role="confirm-delete-sales-template"
        title={'Delete Sales Plan Template'}
        body={'Are you sure to delete ' + (record?.name ?? '') + '?'}
        deleteOpen={deleteOpen}
        isDeleting={isDeleting}
        cancelDelete={cancelDelete}
        confirmedDelete={confirmedDelete}
      />
    </>
  )
}

export default Index
