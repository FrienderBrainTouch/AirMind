import { useNavigate } from 'react-router-dom'
import { Pm25LineChart, Co2LineChart } from '../components/charts/LineChart'
import { StatusDoughnutChart } from '../components/charts/DoughnutChart'

const facilityData = [
  { name: '서울 해맑은초등학교 1층 1반', pm25: '12 ㎍/㎥', co2: '720 ppm', tvoc: '양호', status: 'safe', statusLabel: '정상' },
  { name: '서울 해맑은초등학교 2층 3반', pm25: '28 ㎍/㎥', co2: '1,050 ppm', tvoc: '보통', status: 'caution', statusLabel: '주의' },
  { name: '성동구 무지개어린이집', pm25: '35 ㎍/㎥', co2: '980 ppm', tvoc: '양호', status: 'caution', statusLabel: '주의' },
  { name: '일산 효누리요양원', pm25: '8 ㎍/㎥', co2: '650 ppm', tvoc: '양호', status: 'safe', statusLabel: '정상' },
  { name: '마포 푸른하늘초등학교 3층 2반', pm25: '42 ㎍/㎥', co2: '1,200 ppm', tvoc: '주의', status: 'warning', statusLabel: '경고' },
]

export default function AirQuality() {
  const navigate = useNavigate()

  return (
    <>
      <div className="charts-row">
        <div className="panel chart-panel">
          <div className="panel-header">
            <h2 className="panel-title">시간대별 PM2.5 추이</h2>
          </div>
          <div className="panel-body">
            <div className="chart-container">
              <Pm25LineChart />
            </div>
          </div>
        </div>
        <div className="panel chart-panel">
          <div className="panel-header">
            <h2 className="panel-title">시간대별 CO₂ 추이</h2>
          </div>
          <div className="panel-body">
            <div className="chart-container">
              <Co2LineChart />
            </div>
          </div>
        </div>
        <div className="panel chart-panel">
          <div className="panel-header">
            <h2 className="panel-title">시설별 상태 분포</h2>
          </div>
          <div className="panel-body">
            <div className="chart-container">
              <StatusDoughnutChart />
            </div>
          </div>
        </div>
      </div>

      <div className="panel">
        <div className="panel-header">
          <h2 className="panel-title">시설별 공기질 현황</h2>
          <a href="#" className="panel-link">전체보기</a>
        </div>
        <div className="panel-body">
          <table className="data-table">
            <thead>
              <tr>
                <th>시설명</th>
                <th>PM2.5</th>
                <th>CO₂</th>
                <th>TVOC</th>
                <th>상태</th>
              </tr>
            </thead>
            <tbody>
              {facilityData.map((row) => (
                <tr
                  key={row.name}
                  className="clickable-row"
                  onClick={() => navigate(`/report?facility=${encodeURIComponent(row.name)}`)}
                >
                  <td>{row.name}</td>
                  <td>{row.pm25}</td>
                  <td>{row.co2}</td>
                  <td>{row.tvoc}</td>
                  <td>
                    <span className={`status-badge ${row.status}`}>{row.statusLabel}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}
