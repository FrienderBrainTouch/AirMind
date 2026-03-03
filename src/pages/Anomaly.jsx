import { AnomalyBarChart, ExcessFreqBarChart } from '../components/charts/BarChart'

const anomalyHistory = [
  { time: '14:20', facility: '마포 푸른하늘초등학교 3층 2반', item: 'CO₂', content: '1,200ppm 초과 지속' },
  { time: '13:45', facility: '성동구 무지개어린이집', item: 'PM2.5', content: '기준 근접 급상승' },
  { time: '12:10', facility: '서울 해맑은초등학교 2층 3반', item: '환기', content: '환기 부족 누적' },
]

export default function Anomaly() {
  return (
    <>
      <div className="charts-row charts-row-2">
        <div className="panel chart-panel">
          <div className="panel-header">
            <h2 className="panel-title">이상 패턴 탐지 현황</h2>
          </div>
          <div className="panel-body">
            <div className="chart-container">
              <AnomalyBarChart />
            </div>
          </div>
        </div>
        <div className="panel chart-panel">
          <div className="panel-header">
            <h2 className="panel-title">초과 빈도 분석</h2>
          </div>
          <div className="panel-body">
            <div className="chart-container">
              <ExcessFreqBarChart />
            </div>
          </div>
        </div>
      </div>
      <div className="panel">
        <div className="panel-header">
          <h2 className="panel-title">이상 탐지 이력</h2>
          <a href="#" className="panel-link">전체보기</a>
        </div>
        <div className="panel-body">
          <table className="data-table">
            <thead>
              <tr>
                <th>발생 시각</th>
                <th>시설</th>
                <th>항목</th>
                <th>내용</th>
              </tr>
            </thead>
            <tbody>
              {anomalyHistory.map((row, i) => (
                <tr key={i}>
                  <td>{row.time}</td>
                  <td>{row.facility}</td>
                  <td>{row.item}</td>
                  <td>{row.content}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}
