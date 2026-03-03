import { Outlet, useLocation } from 'react-router-dom'
import { NavLink } from 'react-router-dom'

const menu = [
  { path: '/dashboard', label: '대시보드' },
  { path: '/air-quality', label: '공기질 현황' },
  { path: '/anomaly', label: '이상 탐지' },
  { path: '/risk', label: '민원 리스크' },
  { path: '/report', label: '리포트' },
  { path: '/settings', label: '설정' },
]

const titleMap = {
  '/dashboard': '대시보드',
  '/air-quality': '공기질 현황',
  '/anomaly': '이상 탐지',
  '/risk': '민원 리스크',
  '/report': '리포트',
  '/settings': '설정',
}

export default function Layout() {
  const location = useLocation()
  const path = location.pathname
  const pageTitle = titleMap[path] || '대시보드'

  return (
    <div className="dashboard-body">
      <aside className="sidebar">
        <div className="sidebar-header">
          <span className="logo">AirMind</span>
          <span className="logo-sub">실내 공기질 통합관리</span>
        </div>
        <nav className="sidebar-nav">
          {menu.map(({ path: to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            >
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-footer">
          <span className="badge">청정대기</span>
        </div>
      </aside>
      <div className="main-wrap">
        <header className="top-bar">
          <div className="top-bar-left">
            <h1 className="page-title">{pageTitle}</h1>
            <span className="breadcrumb">홈 &gt; {pageTitle}</span>
          </div>
          <div className="top-bar-right">
            <span className="top-date">
              {new Date().toLocaleDateString('ko-KR', {
                year: 'numeric',
                month: '2-digit',
                day: '2-digit',
                hour: '2-digit',
                minute: '2-digit',
              })}
            </span>
            <div className="user-area">
              <span className="user-name">관리자</span>
            </div>
          </div>
        </header>
        <main className="dashboard-main">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
