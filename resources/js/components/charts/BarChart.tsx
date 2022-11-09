import { Bar } from "react-chartjs-2"

// future props
// labels
// dataset [{label, data: [], backgroundColor }]
interface Props {
  type?: 'horizontal'|'vertical',
  data: any,
}

const BarChart = (props: Props) => {
  const _type = props.type ?? 'vertical'

  let options:any = {
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: {
          usePointStyle: true,
          boxWidth: 6,
          padding: 16,
        },
      },
    },
  };

  if (_type == 'horizontal') {
    options = {
      indexAxis: 'y' as const,
      elements: {
        bar: {
          borderWidth: 2,
          borderColor: 'transparent',
          borderRadius: {
            topRight: 99,
            bottomRight: 99,
          },
        },
      },
      plugins: {
        legend: {
          position: 'bottom' as const,
          labels: {
            usePointStyle: true,
            boxWidth: 6,
            padding: 16,
          },
        },
      },
    }
  }

  options = {
    ...options,
    responsive: true,
    // maintainAspectRatio: false,
    scales: {
      x: {
        display: _type != 'horizontal',
        grid: {
          drawBorder: false,
          display: false
        }
      },
      y: {
        grid: {
          drawBorder: false,
          display: false
        }
      }
    }
  }

  /*
  // reference for labels & data
  const labels = [
    'Building',
    'Industry',
    'Automotive',
    'Shipping',
  ];

  const data = {
    labels,
    datasets: [
      {
        label: ' Satisfy',
        data: labels.map(() => globalThis._.random(1,50)),
        backgroundColor: '#ebb636',
      },
      {
        label: ' Grow',
        data: labels.map(() => globalThis._.random(1,50)),
        backgroundColor: '#b16160',
      },
      {
        label: ' Maintain',
        data: labels.map(() => globalThis._.random(1,50)),
        backgroundColor: '#57849c',
      },
    ],
  }; */

  return (
    <>
      <Bar options={options} data={props.data} />
    </>
  )
}

export default BarChart
