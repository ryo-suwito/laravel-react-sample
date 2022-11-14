import StaticTable from "@/components/StaticTable"

const ObjectiveTable = () => {
  return (
    <>
      <StaticTable
        columns={[
          { field: 'type', header: 'Type', headerClassName: 'font-normal text-gray-500 bg-gray-100 border-b-gray-400' },
          { field: 'object', header: 'Objective', headerClassName: 'font-normal text-gray-500 bg-gray-100 border-b-gray-400' },
          { field: 'action', header: 'Development Action', headerClassName: 'font-normal text-gray-500 bg-gray-100 border-b-gray-400' },
          { field: 'status', header: 'Status', headerClassName: 'font-normal text-gray-500 bg-gray-100 border-b-gray-400' },
          { field: 'due_date', header: 'Due Date', headerClassName: 'font-normal text-gray-500 bg-gray-100 border-b-gray-400' },
        ]}
        data={[
          {
            type: 'Competence',
            object: 'Become knowledgeable in the shipbuilding segment',
            action: 'Make at least 5 joint visits with Sarah.  ',
            status: 'Late',
            due_date: 'January 01, 2022',
          },
          {
            type: 'Competence',
            object: 'Become knowledgeable in the industry segment',
            action: 'Make at least 5 joint visits with Sam.  ',
            status: 'on track',
            due_date: 'January 01, 2022',
          },
          {
            type: 'Energy',
            object: 'Become motivated to increase sales and activity ..',
            action: 'Get leads from marketing. Train ..',
            status: 'on track',
            due_date: 'January 01, 2022',
          },
          {
            type: 'Energy',
            object: 'Become knowledgeable in the industry segment',
            action: 'Make at least 5 joint visits with Noah.',
            status: 'on track',
            due_date: 'January 01, 2022',
          },
          {
            type: 'Energy',
            object: 'Become knowledgeable in the industry segment',
            action: 'Make at least 5 joint visits with Sam.',
            status: 'on track',
            due_date: 'January 01, 2022',
          },
        ]}
        borderType="line"
      />
    </>
  )
}

export default ObjectiveTable
