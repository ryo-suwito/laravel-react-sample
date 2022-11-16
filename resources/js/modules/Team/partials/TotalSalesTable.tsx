import StaticTable from "@/components/StaticTable"

const TotalSalesTable = () => {
  return (
    <>
      <StaticTable
        columns={[
          { field: 'id', header: 'Segment', fieldClassName: 'bg-brand-blue-light border-gray-200', headerClassName: 'font-normal' },
          { field: 'buildings', header: 'Buildings', fieldClassName: 'text-center', headerClassName: 'font-normal' },
          { field: 'industry', header: 'Industry', fieldClassName: 'text-center', headerClassName: 'font-normal' },
          { field: 'automotive', header: 'Automotive', fieldClassName: 'text-center', headerClassName: 'font-normal' },
          { field: 'shipping', header: 'Shipping', fieldClassName: 'text-center', headerClassName: 'font-normal' },
        ]}
        data={[
          { id: 'Satisfy', buildings: '$100', industry: '', automotive: '$150', shipping: '' },
          { id: 'Grow', buildings: '', industry: '$50', automotive: '$75', shipping: '' },
          { id: 'New', buildings: '$40', industry: '', automotive: '', shipping: '' },
        ]}
        header={'Total Sales: $555'}
      />
    </>
  )
}

export default TotalSalesTable
