import StaticTable from "@/components/StaticTable"

const ActivityTable = () => {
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
          { id: 'Satisfy', buildings: '15%', industry: '', automotive: '16%', shipping: '' },
          { id: 'Grow', buildings: '', industry: '20%', automotive: '25%', shipping: '' },
          { id: 'New', buildings: '5%', industry: '', automotive: '4%', shipping: '15%' },
        ]}
        header={'Total Activity: 500%'}
      />
    </>
  )
}

export default ActivityTable
