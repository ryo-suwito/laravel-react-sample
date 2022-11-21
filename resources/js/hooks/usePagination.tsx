import { useState, useEffect, useCallback } from "react"
import axios from "axios"
import route from "ziggy-js"

type UsePaginationProps = {
  routeName: string, // will be used with ziggy-js route method
  routeParams?: object,
  page?: number,
  limit?: number,
}

type UsePaginationReturn = {
  pagination,
  currentPage: number,
  handleCurrentPage: (page: number) => void,
  pageLimit: number,
  handlePageLimit: (limit: number) => void,
  search: string,
  handleSearch: (search: string, otherFilters?: object) => void,
  loading: boolean,
  handleRefresh: () => void,
}

// NOTE: latest version, with option to set otherFilters using handleSearch(query:string, otherFilters?: object)
export default function usePagination({
  routeName,
  routeParams,
  page = 1,
  limit = 10,
}: UsePaginationProps): UsePaginationReturn {
  // pagination is based on laravel pagination response
  const initialPagination = {
    data: [],
    meta: {
      links: [{label:'', url: '', active: false}]
    }
  }
  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(page)
  const [pageLimit, setPageLimit] = useState(limit)
  const [pagination, setPagination] = useState(initialPagination)
  const [search,setSearch] = useState('')
  const [otherFilters, setOtherFilters] = useState<object|undefined>(undefined)
  const [refresh, setRefresh] = useState(true)

  const fetchData = useCallback(
    async (_routeName: string, _page: number, _limit: number, _search: string, _routeParams?: object, _filters?: object) => {
      try {
        const _options = {
          query: _search,
          ..._filters ?? {},
        }
        const url = route(_routeName, { ..._routeParams, page: _page, limit: _limit, ..._options })
        const res = await axios.get(url)
        // console.log('fetch ok', { _routeName, _page, _limit }, res)
        if (res && res.data) {
          setPagination(res.data)
        }
      } catch (e) {
        console.log('fetch error', { _routeName, _page, _limit }, e)
        // addToast(e as string, { appearance: 'error', autoDismiss: true })
        // TODO: decouple toast to be flexible what toast to use (e.g. react-toast-notifications or mui/snackbar)
      } finally {
        setLoading(false)
        setRefresh(false)
      }
    },
    [setPagination]
  )

  const handleCurrentPage = (value: number) => {
    console.log('handleCurrentPage', value)
    setLoading(true)
    setCurrentPage(value)
    handleRefresh()
  }
  const handlePageLimit = (value: number) => {
    console.log('handlePageLimit', value)
    setLoading(true)
    setPageLimit(value)
    setCurrentPage(1) // reset page to 1 if page limit changes
    handleRefresh()
  }
  const handleRefresh = () => {
    console.log('handleRefresh')
    setLoading(true)
    setRefresh(true)
  }

  // NOTE: Ideal usage of handleSearch:
  // - integrate with TextField@onKeyPress
  // sample usage:
  // <TextField
  //   onKeyPress={(e) => {
  //     if (e.key === 'Enter') {
  //       handleSearch(e.target.value);
  //     }
  //   }}
  // />
  const handleSearch = (search: string, otherFilters?: object) => {
    setLoading(true)
    setCurrentPage(1) // reset page on search
    setSearch(search)
    setOtherFilters(otherFilters)
    handleRefresh()
  }

  useEffect(() => {
    if (refresh) {
      fetchData(routeName, currentPage, pageLimit, search, routeParams, otherFilters)
    }
  }, [refresh, fetchData, routeName, currentPage, pageLimit, search, routeParams, otherFilters])

  return {
    pagination,
    currentPage,
    handleCurrentPage,
    pageLimit,
    handlePageLimit,
    search,
    handleSearch,
    loading,
    handleRefresh,
  }
}
