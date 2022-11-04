import DeleteIcon from "@/components/DeleteIcon"
import EditIcon from "@/components/EditIcon"
import Header from "@/components/Header"
import PaginationBar from "@/components/PaginationBar"
import DefaultLayout from "@/layouts/DefaultLayout"
import { Inertia } from "@inertiajs/inertia"
import { Delete, Edit, Search } from "@mui/icons-material"
import { Button, IconButton, Toolbar } from "@mui/material"
import { DataGrid, GridColDef,GridEventListener,GridRenderCellParams, GridRowParams } from "@mui/x-data-grid"
import { useState } from "react"
import route from "ziggy-js"
import AddMemberButton from "./partials/AddMemberButton"

const Index = (props) => {
  const tableColumns: GridColDef[] = [
    { field: 'name', headerName: 'Name', width: 200, sortable: false },
    { field: 'role', headerName: 'Role', width: 150, sortable: false },
    { field: 'line_manager', headerName: 'Line Manager', width: 150, sortable: false },
    {
      field: 'status',
      headerName: 'Status',
      width: 150,
      sortable: false,
      renderCell: (params: GridRenderCellParams) => (
        <div className="flex items-center justify-start space-x-2">
          <div className="w-3 h-3 bg-success rounded-full"></div>
          <div>{params.row.status}</div>
        </div>
      ),
    },
    {
      field: 'activity_performance',
      headerName: 'Activity Performance',
      width: 180,
      sortable: false,
      renderCell: (params: GridRenderCellParams) => (
        <div className="flex items-center justify-start space-x-2">
          <div className="w-3 h-3 bg-warning rounded-full"></div>
          <div>{params.row.activity_performance}%</div>
        </div>
      ),
    },
    {
      field: 'sales_performance',
      headerName: 'Sales Performance',
      width: 150,
      sortable: false,
      renderCell: (params: GridRenderCellParams) => (
        <div className="flex items-center justify-start space-x-2">
          <div className="w-3 h-3 bg-warning rounded-full"></div>
          <div>{params.row.sales_performance}%</div>
        </div>
      ),
    },
    { field: 'last_activity', headerName: 'Last Activity', width: 150, sortable: false },
    { field: 'next_activity', headerName: 'Next Activity', width: 150, sortable: false },
    {
      field: 'action',
      headerName: '',
      width: 120,
      sortable: false ,
      renderCell: (params: GridRenderCellParams) => (
        <div className="flex items-center justify-start space-x-1">
          <EditIcon role={`edit-${params.row.id}`} />
          <DeleteIcon role={`delete-${params.row.id}`} />
        </div>
      ),
    },
  ]
  const data = [
    {
      id: 1,
      name: 'John Doe',
      role: 'Sales Manager',
      line_manager: 'Jonas M.',
      status: 'Active',
      activity_performance: 55,
      sales_performance: 75,
      last_activity: '20 Dec, 2020',
      next_activity: '11 Jan, 2021',
    },
    {
      id: 2,
      name: 'John Doe',
      role: 'Sales Rep',
      line_manager: 'Jonas M.',
      status: 'Active',
      activity_performance: 55,
      sales_performance: 75,
      last_activity: '20 Dec, 2020',
      next_activity: '11 Jan, 2021',
    },
    {
      id: 3,
      name: 'John Doe',
      role: 'Sales Manager',
      line_manager: 'Jonas M.',
      status: 'Active',
      activity_performance: 55,
      sales_performance: 75,
      last_activity: '20 Dec, 2020',
      next_activity: '11 Jan, 2021',
    },
  ]
  const [hasData, setHasData] = useState(false)

  const handleRowClick: GridEventListener<'rowClick'> = (params: GridRowParams) => {
    Inertia.visit(route('teams.member.overview', params.row.id))
  }

  return (
    <>
      <Header
        header={'Teams'}
        endHeader={(
          <button className="px-2 py-0.5 bg-primary rounded-lg text-white ml-10" onClick={() => setHasData(!hasData)}>toggle data</button>
        )}
      />
      <div className="mx-8 my-5 space-y-5">
        {hasData ? (<>
          <Toolbar className="flex items-center justify-between space-x-4 px-0">
            <div className="grow relative">
              <Search fontSize="small" className="text-primary absolute top-3 left-3" />
              <input
                className="w-full pl-10 pr-4 py-2 rounded-lg placeholder:text-primary border border-gray-400 focus:outline-primary"
                placeholder="Search"
              />
            </div>
            <div className="w-40">
              <AddMemberButton />
            </div>
          </Toolbar>

          <div className="w-full" style={{ height: 'calc(100vh - 300px)' }}>
            <DataGrid
              rows={data}
              columns={tableColumns}
              onRowClick={handleRowClick}
              disableColumnMenu
              hideFooter
              sx={{ borderRadius: '10px' }}
            />
          </div>
          <PaginationBar currentPage={1} lastPage={10} handleCurrentPage={() => false} />
        </>) : (
          <div className="w-full border border-gray-400 rounded-lg flex flex-col items-center justify-center space-y-4"
            style={{ height: 'calc(100vh - 190px)' }}
          >
            <div className="text-[30px] text-black">{'Your Team'}</div>
            <div className="text-xl text-black">{'You have not defined your team, you can add them here.'}</div>
            <div className="pt-5 flex flex-row items-center justify-center space-x-6">
              <div className="w-40">
                <AddMemberButton />
              </div>
              <div className="w-40">
                <Button className="w-full bg-secondary rounded-lg px-6 py-2.5 text-white hover:bg-secondary">
                  <div>{'Bulk Import'}</div>
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  )
}

export default Index
