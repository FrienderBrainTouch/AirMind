import { useSearchParams, useNavigate } from 'react-router-dom'
import { Pm25LineChart, Co2LineChart } from '../components/charts/LineChart'
import { WeeklyExcessBarChart } from '../components/charts/BarChart'

const reports = [
  { period: '2025.02', facility: '서울 해맑은초등학교 1층 1반', created: '2025.03.01' },
  { period: '2025.02', facility: '서울 해맑은초등학교 2층 3반', created: '2025.03.01' },
  { period: '2025.02', facility: '성동구 무지개어린이집', created: '2025.03.01' },
  { period: '2025.02', facility: '일산 효누리요양원', created: '2025.03.01' },
  { period: '2025.02', facility: '마포 푸른하늘초등학교 3층 2반', created: '2025.03.02' },
  { period: '2025.02', facility: '전체 시설', created: '2025.03.02' },
]

export default function Report() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const facility = searchParams.get('facility')
  const filtered = facility ? reports.filter((r) => r.facility === facility) : reports

  // 시설이 선택된 상세 보기
  if (facility && filtered.length > 0) {
    const r = filtered[0]
    return (
      <div className="panel">
        <div className="panel-header">
          <h2 className="panel-title">{facility} 리포트</h2>
          <button type="button" className="btn-primary">
            PDF 다운로드
          </button>
        </div>
        <div className="panel-body">
          <div className="report-meta">
            <span className="chip">보고 기간 {r.period}</span>
            <span className="chip">생성일 {r.created}</span>
          </div>

          <section className="report-section">
            <h3 className="report-section-title">1. 월간 공기질 요약</h3>
            <div className="report-kpi-row">
              <div className="report-kpi">
                <span className="label">PM2.5 기준 초과 시간</span>
                <span className="value">18시간</span>
                <span className="sub">전월 대비 -20%</span>
              </div>
              <div className="report-kpi">
                <span className="label">CO₂ 1,000ppm 초과 시간</span>
                <span className="value">24시간</span>
                <span className="sub">전월 대비 -25%</span>
              </div>
              <div className="report-kpi">
                <span className="label">민원 리스크 점수</span>
                <span className="value">72점</span>
                <span className="sub">주의 단계 (관리 필요)</span>
              </div>
            </div>
          </section>

          <section className="report-section">
            <h3 className="report-section-title">2. 월간 공기질 추이</h3>
            <div className="report-charts-row">
              <div className="report-chart-wrap">
                <h4 className="report-chart-title">시간대별 PM2.5</h4>
                <div className="report-chart-container">
                  <Pm25LineChart />
                </div>
              </div>
              <div className="report-chart-wrap">
                <h4 className="report-chart-title">시간대별 CO₂</h4>
                <div className="report-chart-container">
                  <Co2LineChart />
                </div>
              </div>
              <div className="report-chart-wrap">
                <h4 className="report-chart-title">주별 기준 초과 시간</h4>
                <div className="report-chart-container">
                  <WeeklyExcessBarChart />
                </div>
              </div>
            </div>
          </section>

          <section className="report-section">
            <h3 className="report-section-title">3. 기준 초과 시간</h3>
            <table className="data-table">
              <thead>
                <tr>
                  <th>항목</th>
                  <th>초과 시간</th>
                  <th>주요 시간대</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>PM2.5</td>
                  <td>18시간/월</td>
                  <td>등하교 시간, 미세먼지 집중일</td>
                </tr>
                <tr>
                  <td>CO₂</td>
                  <td>24시간/월</td>
                  <td>오전 3~4교시, 오후 1~2교시</td>
                </tr>
                <tr>
                  <td>환기 부족</td>
                  <td>12시간/월</td>
                  <td>장마철, 난방 가동 시간대</td>
                </tr>
              </tbody>
            </table>
          </section>

          <section className="report-section">
            <h3 className="report-section-title">4. 조치 이력 및 권고 사항</h3>
            <ul className="report-list">
              <li>CO₂ 초과 알림에 따른 창문 환기 조치 8회 수행</li>
              <li>PM2.5 농도 급상승 시 공기청정기 강풍 모드 5회 가동</li>
              <li>교실 환기 수칙 안내문 재배포 및 교사 교육 1회 실시</li>
            </ul>
          </section>
        </div>
      </div>
    )
  }

  // 기본 목록 보기
  return (
    <div className="panel">
      <div className="panel-header">
        <h2 className="panel-title">월간 리포트 목록</h2>
        <a href="#" className="panel-link">생성</a>
      </div>
      <div className="panel-body">
        <table className="data-table">
          <thead>
            <tr>
              <th>보고 기간</th>
              <th>시설</th>
              <th>생성일</th>
              <th>다운로드</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((r, i) => (
              <tr
                key={i}
                className="clickable-row"
                onClick={() => navigate(`/report?facility=${encodeURIComponent(r.facility)}`)}
              >
                <td>{r.period}</td>
                <td>{r.facility}</td>
                <td>{r.created}</td>
                <td><a href="#" className="panel-link" onClick={(e) => { e.stopPropagation(); e.preventDefault(); }}>PDF</a></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
