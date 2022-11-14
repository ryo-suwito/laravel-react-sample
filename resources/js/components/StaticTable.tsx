
interface Props {
  columns: {
    field: string,
    header: string,
    fieldClassName?: string,
    headerClassName?: string,
  }[],
  data: any[],
  header?: string,
  borderType?: 'grid'|'line',
}

const StaticTable = (props: Props) => {
  const _borderType = props.borderType ?? 'grid'

  return (
    <div className="w-full flex flex-col space-y-1 max-w-full overflow-x-auto">
      {props.header ? (
        <div className="w-full bg-gray-200 rounded-lg px-4 py-2 text-center text-xl font-medium">{props.header}</div>
      ) : undefined}
      <table className="table-fixed w-full border-separate border-spacing-0 overflow-hidden bg-main-bg rounded-lg text-base text-main-fg text-left">
        <thead>
          <tr>
            {props.columns.map(col => (
              <th key={`${col.field}-${Math.random()}`}
                className={[
                  'bg-gray-200 px-6 py-3 border-2 border-gray-200 border-r-0 last:border-r-2 border-b-main-bg first:rounded-tl-xl last:rounded-tr-xl',
                  'truncate text-ellipsis overflow-hidden',
                  col.headerClassName ?? '',
                ].join(' ')}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {props.data.map((row, rowIndex) => (
            <tr key={`${rowIndex}-${Math.random()}`}>
              {props.columns.map((col, colIndex) => (
                <td
                  key={`${rowIndex}-${colIndex}-${Math.random()}`}
                  className={[
                    'px-6 py-3 border-2 first:border-l-2 last:border-r-2 ',
                    _borderType == 'line' ? 'border-t-0 border-x-0 ' : 'border-t-0 border-r-0 ',
                    rowIndex == (props.data.length-1) ? 'first:rounded-bl-xl last:rounded-br-xl' : '',
                    col.fieldClassName ?? 'bg-main-bg border-gray-200',
                  ].join(' ')}
                >
                  {row[col.field] ?? ''}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default StaticTable
