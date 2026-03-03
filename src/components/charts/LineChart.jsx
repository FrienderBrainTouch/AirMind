import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js'
import { Line } from 'react-chartjs-2'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
)

const options = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false,
    },
  },
  scales: {
    y: {
      beginAtZero: true,
      grid: { color: 'rgba(0,0,0,0.06)' },
    },
    x: {
      grid: { display: false },
    },
  },
}

export function Pm25LineChart() {
  const labels = ['06시', '08시', '10시', '12시', '14시', '16시', '18시']
  const data = {
    labels,
    datasets: [
      {
        label: 'PM2.5 (㎍/㎥)',
        data: [18, 22, 28, 25, 32, 24, 20],
        borderColor: '#1428a0',
        backgroundColor: 'rgba(20, 40, 160, 0.1)',
        fill: true,
        tension: 0.3,
      },
    ],
  }
  return <Line options={options} data={data} />
}

export function Co2LineChart() {
  const labels = ['06시', '08시', '10시', '12시', '14시', '16시', '18시']
  const data = {
    labels,
    datasets: [
      {
        label: 'CO₂ (ppm)',
        data: [520, 680, 920, 1050, 980, 850, 620],
        borderColor: '#059669',
        backgroundColor: 'rgba(5, 150, 105, 0.1)',
        fill: true,
        tension: 0.3,
      },
    ],
  }
  return <Line options={options} data={data} />
}
