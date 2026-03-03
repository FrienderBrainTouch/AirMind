export default function Risk() {
  return (
    <>
      <div className="kpi-row">
        <div className="kpi-card caution">
          <span className="kpi-label">주의 등급</span>
          <span className="kpi-value">2</span>
          <span className="kpi-unit">건</span>
        </div>
        <div className="kpi-card warning">
          <span className="kpi-label">심각 등급</span>
          <span className="kpi-value">1</span>
          <span className="kpi-unit">건</span>
        </div>
      </div>
      <div className="panel">
        <div className="panel-header">
          <h2 className="panel-title">민원 리스크 시설 목록</h2>
        </div>
        <div className="panel-body">
          <table className="data-table">
            <thead>
              <tr>
                <th>시설명</th>
                <th>리스크 등급</th>
                <th>초과 빈도</th>
                <th>비고</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>마포 푸른하늘초등학교 3층 2반</td>
                <td><span className="status-badge warning">심각</span></td>
                <td>8회/월</td>
                <td>CO₂ 지속 초과</td>
              </tr>
              <tr>
                <td>성동구 무지개어린이집</td>
                <td><span className="status-badge caution">주의</span></td>
                <td>5회/월</td>
                <td>PM2.5 주의</td>
              </tr>
              <tr>
                <td>서울 해맑은초등학교 2층 3반</td>
                <td><span className="status-badge caution">주의</span></td>
                <td>3회/월</td>
                <td>환기 부족</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}
