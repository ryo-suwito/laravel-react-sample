interface Props {
  next: () => void,
}

const AddIntro1 = (props: Props) => {
  const race = [
    { key: 'R', title: 'Results (Targets)', description: 'The Sales objectives broken down on different segments, customers groups, verticals or however you set your sales objectives' },
    { key: 'A', title: 'Activity', description: 'The Activities needed to do to reach your above sales objectives.' },
    { key: 'C', title: 'Competence', description: 'The Capability in terms of competence needed to execute the above activities' },
    { key: 'E', title: 'Energy', description: 'The Energy and motivation needed to develop the Capability and perform the Activity' },
  ]
  return (
    <div className="flex min-h-screen p-8 bg-gray-300">
      <div className="m-auto w-8/12 lg:w-9/12 md:w-11/12 sm:w-full xs:w-full h-[702px] shadow-xl rounded-3xl overflow-hidden grid grid-cols-2 gap-0">
        <div className="flex min-h-full bg-primary lg:px-16 lg:py-28 md:px-8 md:py-10">
          <div className="my-auto w-full flex flex-col items-start justify-start space-y-8">
            {race.map(row => (
              <div key={row.key} className="flex flex-row items-start justify-start space-x-4">
                <div className="rounded-xl bg-main-bg text-main-fg text-[35px] font-bold px-[19px] py-2">{row.key}</div>
                <div className="-mt-1 grow text-main-bg flex flex-col items-start space-y-1">
                  <div className="text-[26px] font-semibold leading-0">{row.title}</div>
                  <div className="text-lg leading-[21px]">{row.description}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="h-full bg-white relative grid grid-cols-1">
          <div className="absolute p-10">
            <div className="text-4xl font-semibold leading-[47px]">Sales Planning Administration: Overview</div>
            <div className="text-xl text-gray-500 mt-[18px]">
              In the following screen you'll configure the sales plan using our propriety RACE™ model, that helps the sales reps plan how to achieve their sales objectives
            </div>
          </div>

          <div className="w-full flex items-center justify-between absolute bottom-0 p-10">
            <div className="flex items-center justify-start space-x-5">
              <div className="w-[30px] h-[30px] rounded-full border border-primary p-1 flex items-center justify-center">
                <div className="w-4 h-4 rounded-full bg-primary"></div>
              </div>
              <div className="w-5 h-5 rounded-full bg-brand-blue-light"></div>
            </div>
            <div>
              <button
                className="w-28 text-2xl bg-primary text-main-bg py-3 px-6 rounded-lg hover:bg-primary hover:text-main-bg"
                onClick={props.next}
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AddIntro1
