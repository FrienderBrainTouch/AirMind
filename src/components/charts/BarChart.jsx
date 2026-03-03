import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'
import { Bar } from 'react-chartjs-2'

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
)

const options = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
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

export function AnomalyBarChart() {
  const labels = ['A초등', 'B어린이집', 'C요양', 'D초등', 'E시설']
  const data = {
    labels,
    datasets: [
      {
        label: '이상 탐지 횟수',
        data: [3, 5, 1, 8, 2],
        backgroundColor: 'rgba(20, 40, 160, 0.7)',
        borderRadius: 6,
      },
    ],
  }
  return <Bar options={options} data={data} />
}

export function ExcessFreqBarChart() {
  const labels = ['PM2.5 초과', 'CO₂ 초과', '환기 부족']
  const data = {
    labels,
    datasets: [
      {
        label: '건수',
        data: [12, 18, 9],
        backgroundColor: ['#dc2626', '#d97706', '#059669'].map((c) => c + 'cc'),
        borderRadius: 6,
      },
    ],
  }
  return <Bar options={options} data={data} />
}

/** 리포트용: 주별 기준 초과 발생 시간 */
export function WeeklyExcessBarChart() {
  const labels = ['1주차', '2주차', '3주차', '4주차']
  const data = {
    labels,
    datasets: [
      {
        label: '초과 시간(시간)',
        data: [8, 12, 14, 10],
        backgroundColor: 'rgba(20, 40, 160, 0.7)',
        borderRadius: 6,
      },
    ],
  }
  return <Bar options={options} data={data} />
}
