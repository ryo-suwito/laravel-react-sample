import { Pagination } from "@mui/material"

interface Props {
  currentPage: number,
  handleCurrentPage: (_page: number) => void,
  // pageLimit?: number,
  // handlePageLimit?: (_limit: number) => void,
  meta: {
    from?: number,
    to?: number,
    total?: number,
    last_page?: number,
  },
}

const PaginationBar = (props: Props) => {
  return (
    <div className="flex items-center justify-between space-x-4">
      <div className="text-gray-400">
        {'Showing '}
        <span className="text-primary font-medium">{props.meta.from ?? 0}</span>
        {' to '}
        <span className="text-primary font-medium">{props.meta.to ?? 0}</span>
        {' of '}
        <span className="text-primary font-medium">{props.meta.total ?? 0}</span>
        {' results'}
      </div>
      {/* <div>
        <FormControl sx={{ m: 1, minWidth: 80 }} size="small">
          <InputLabel id="per-page">{'Per page'}</InputLabel>
          <Select
            role="page-limit"
            size="small"
            labelId="per-page"
            id="per-page"
            value={pageLimit.toString()}
            label="Per page"
            onChange={(e: SelectChangeEvent) => handlePageLimit(Number(e.target.value))}
          >
            {[10,25,50].map((limit) => (
              <MenuItem key={limit} value={limit}>{limit}</MenuItem>
            ))}
          </Select>
        </FormControl>
      </div> */}
      <div>
        <Pagination
          role="pagination"
          color="primary"
          className="text-main-fg"
          count={props.meta.last_page ?? 1}
          page={props.currentPage ?? 1}
          onChange={(_e, page) => props.handleCurrentPage(page)}
        />
      </div>
    </div>
  )
}

export default PaginationBar
