import ConfirmDeleteDialog from "@/components/ConfirmDeleteDialog"
import DeleteIcon from "@/components/DeleteIcon"
import EditIcon from "@/components/EditIcon"
import Header from "@/components/Header"
import PaginationBar from "@/components/PaginationBar"
import useConfirmDeletes from "@/hooks/useConfirmDeletes"
import usePagination from "@/hooks/usePagination"
import { __ } from "@/locale"
import { Inertia } from "@inertiajs/inertia"
import { Search } from "@mui/icons-material"
import { Button, Toolbar } from "@mui/material"
import { DataGrid, GridColDef, GridEventListener, GridRenderCellParams, GridRowParams } from "@mui/x-data-grid"
import { ChangeEvent, KeyboardEvent, useState } from "react"
import route from "ziggy-js"
import AddMemberButton from "./partials/AddMemberButton"

interface Props {
  has_members: boolean,
}
const Index = (props: Props) => {
  const tableColumns: GridColDef[] = [
    {
      field: 'name',
      headerName: __('teams.name'),
      width: 250,
      sortable: false,
      renderCell: (params: GridRenderCellParams) => (
        <div className="flex items-center justify-start space-x-3">
          <div className="w-8 h-8 bg-gray-300 text-sm font-medium text-primary rounded-full flex items-center justify-center">
            {String(params.row.name).substring(0, 2).toUpperCase()}
          </div>
          <div className="font-medium">{params.row.name}</div>
        </div>
      ),
    },
    { field: 'role', headerName: __('teams.role'), width: 180, sortable: false },
    { field: 'line_manager', headerName: __('teams.line_manager'), width: 150, sortable: false },
    {
      field: 'status',
      headerName: __('general.status'),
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
      headerName: __('teams.activity_performance'),
      width: 180,
      sortable: false,
      renderCell: (params: GridRenderCellParams) => (
        <div className="flex items-center justify-start space-x-2">
          <div className="w-3 h-3 bg-warning rounded-full"></div>
          <div>{params.row.activity_performance}</div>
        </div>
      ),
    },
    {
      field: 'sales_performance',
      headerName: __('teams.sales_performance'),
      width: 150,
      sortable: false,
      renderCell: (params: GridRenderCellParams) => (
        <div className="flex items-center justify-start space-x-2">
          <div className="w-3 h-3 bg-warning rounded-full"></div>
          <div>{params.row.sales_performance}</div>
        </div>
      ),
    },
    { field: 'last_activity', headerName: __('teams.last_activity'), width: 150, sortable: false },
    { field: 'next_activity', headerName: __('teams.next_activity'), width: 150, sortable: false },
    {
      field: 'action',
      headerName: '',
      width: 120,
      sortable: false,
      renderCell: (params: GridRenderCellParams) => (
        <div className="flex items-center justify-start space-x-1">
          <EditIcon role={`edit-${params.row.id}`} onClick={() => Inertia.visit(route('teams.edit', params.row.id))} />
          <DeleteIcon role={`delete-${params.row.id}`} onClick={(e) => confirmDelete(e, params.row)} />
        </div>
      ),
    },
  ]

  const {
    pagination,
    currentPage,
    handleCurrentPage,
    // pageLimit,
    // handlePageLimit,
    handleSearch,
    loading: loadingPagination,
    handleRefresh,
  } = usePagination({ routeName: 'teams.index' })

  // search
  const [searchQuery, setSearchQuery] = useState('')
  const triggerSearch = () => handleSearch(searchQuery)

  const handleRowClick: GridEventListener<'rowClick'> = (params: GridRowParams) => {
    Inertia.visit(route('teams.show', params.row.id))
  }

  const {
    deleteOpen,
    isDeleting,
    recordToDelete: record,
    confirmDelete,
    cancelDelete,
    confirmedDelete,
  } = useConfirmDeletes({ routeName: 'teams.destroy', cbSuccess: handleRefresh })

  return (
    <>
      <Header title={'Teams'} />
      <div className="mx-8 my-5 space-y-5">
        {!props.has_members ? (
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
        ) : (<>
          <Toolbar className="flex items-center justify-between space-x-4 px-0">
            <div className="grow relative">
              <Search fontSize="small" className="text-primary absolute top-3 left-3" />
              <input
                className="w-full pl-10 pr-4 py-2 rounded-lg placeholder:text-primary border border-gray-400 focus:outline-primary"
                placeholder={__('teams.search_member')+'...'}
                onChange={(e: ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
                onKeyPress={(e: KeyboardEvent<HTMLInputElement>) => {
                  if (e.key === 'Enter') {
                    triggerSearch()
                  }
                }}
              />
            </div>
            <div className="w-40">
              <AddMemberButton />
            </div>
          </Toolbar>

          <div className="w-full" style={{ height: 'calc(100vh - 300px)' }}>
            <DataGrid
              rows={pagination.data}
              columns={tableColumns}
              pageSize={pagination.data.length}
              loading={loadingPagination}
              onRowClick={handleRowClick}
              disableColumnMenu
              hideFooter
              className="bg-main-bg text-main-fg"
            />
          </div>
          <PaginationBar currentPage={currentPage} handleCurrentPage={handleCurrentPage} meta={pagination.meta} />
        </>)}
      </div>

      <ConfirmDeleteDialog
        role="confirm-delete-account"
        title={'Delete Account'}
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
