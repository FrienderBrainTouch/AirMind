import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js'
import { Doughnut } from 'react-chartjs-2'

ChartJS.register(ArcElement, Tooltip, Legend)

const options = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'bottom',
    },
  },
}

export function StatusDoughnutChart() {
  const data = {
    labels: ['정상', '주의', '경고'],
    datasets: [
      {
        data: [18, 4, 2],
        backgroundColor: ['#059669', '#d97706', '#dc2626'],
        borderWidth: 0,
      },
    ],
  }
  return <Doughnut options={options} data={data} />
}
