# AirMind · 실내 공기질 통합관리 대시보드

공공시설(학교·어린이집·요양시설)의 실내 공기질을 실시간 모니터링하고, 이상 탐지·민원 리스크 예측·리포트까지 한 화면에서 보는 **ERP 형식 대시보드**입니다.  
React + Vite 기반으로 구성되어 있으며, 제안서/데모용 UI를 목적으로 합니다.

---

## 실행 방법

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev
```

브라우저에서 터미널에 표시된 주소(예: `http://localhost:5173`)로 접속합니다.

```bash
# 프로덕션 빌드
npm run build

# 빌드 결과물 미리보기
npm run preview
```

---

## 화면 구성

| 메뉴 | 설명 |
|------|------|
| **대시보드** | KPI 카드, PM2.5/CO₂/상태 분포 차트, 시설별 현황 테이블, 최근 알림·민원 리스크 요약(한 줄 배치) |
| **공기질 현황** | 시간대별 PM2.5·CO₂·시설별 상태 분포 차트, 시설별 공기질 현황 테이블 |
| **이상 탐지** | 이상 패턴·초과 빈도 차트, 이상 탐지 이력 테이블 |
| **민원 리스크** | 주의/심각 등급 KPI, 리스크 시설 목록 |
| **리포트** | 월간 리포트 목록 테이블 → 행/시설 클릭 시 해당 시설 리포트 상세(요약·그래프·기준 초과·조치 이력, 상단 PDF 다운로드 버튼) |
| **설정** | 설정 placeholder |

- **시설 클릭**: 대시보드·공기질 현황 테이블에서 시설 행을 클릭하면 리포트 페이지로 이동해 해당 시설 리포트 내용이 표시됩니다.
- **리포트 목록 클릭**: 왼쪽 리포트 메뉴의 월간 리포트 목록에서 행을 클릭해도 동일하게 해당 시설 리포트 상세가 열립니다.

---

## 프로젝트 구조

```
AirMind/
├── index.html
├── package.json
├── vite.config.js
├── .gitignore
├── README.md
└── src/
    ├── main.jsx
    ├── App.jsx           # 라우트 정의
    ├── Layout.jsx        # 사이드바 + 상단바 + Outlet
    ├── index.css         # 전역 스타일 (갤럭시 톤)
    ├── components/
    │   └── charts/       # Chart.js 기반 차트 컴포넌트
    │       ├── LineChart.jsx
    │       ├── BarChart.jsx
    │       └── DoughnutChart.jsx
    └── pages/
        ├── Dashboard.jsx
        ├── AirQuality.jsx
        ├── Anomaly.jsx
        ├── Risk.jsx
        ├── Report.jsx    # 목록 + 시설별 상세(그래프 3개 포함)
        └── Settings.jsx
```

---

## 기술 스택

- **React 18** + **Vite 5**
- **React Router 6** (라우팅, 쿼리 파라미터로 시설 선택)
- **Chart.js** + **react-chartjs-2** (라인·막대·도넛 차트)

---

## 라이선스

Private / 프로젝트 내부 사용 목적입니다.
