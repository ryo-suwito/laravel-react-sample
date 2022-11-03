import { Pagination } from "@mui/material"

interface Props {
  pageLimit?: number,
  handlePageLimit?: (_limit: number) => void,
  lastPage: number,
  currentPage: number,
  handleCurrentPage: (_page: number) => void,
}

const PaginationBar = ({
  // pageLimit,
  // handlePageLimit,
  lastPage,
  currentPage,
  handleCurrentPage,
}: Props) => {
  return (
    <div className="flex items-center justify-between space-x-4">
      <div className="text-gray-400">{'Showing'} <span className="text-primary font-medium">{1}</span> {'to'} <span className="text-primary font-medium">{50}</span> of <span className="text-primary font-medium">{233}</span> {'results'}</div>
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
          count={lastPage}
          page={currentPage}
          onChange={(_e, page) => handleCurrentPage(page)}
        />
      </div>
    </div>
  )
}

export default PaginationBar
