import { useState } from 'react'

interface Props {
  tabs: Record<string,string>, // {'team':'Team', 'personal':'Personal'},
  active?: string, // e.g. 'team',
  onSelect?: (active: string) => void,
}

const TabPills = (props: Props) => {
  const [active, setActive] = useState(props.active ?? Object.keys(props.tabs)[0] ?? '')
  const handleSelect = (tab: string) => {
    setActive(tab)
    if (props.onSelect) {
      props.onSelect(tab)
    }
  }

  return (
    <ul className="flex items-center rounded-xl bg-main-bg text-main-fg p-[1px] border border-gray-300 cursor-pointer select-none">
      {Object.keys(props.tabs).map(key => (
        <li key={key}
          className={`text-center px-8 py-2 rounded-xl ${active==key ? 'bg-secondary text-main-bg':''} transition duration-150 ease`}
          onClick={() => handleSelect(key)}
        >
          {props.tabs[key]}
        </li>
      ))}
    </ul>
  )
}

export default TabPills
