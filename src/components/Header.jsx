import { Link, useLocation } from 'react-router-dom'

export default function Header() {
  const location = useLocation()

  return (
    <header className="header">
      <div className="header-content">
        <h1 className="logo">
          <Link to="/">Панель процессинга</Link>
        </h1>
        <nav className="nav">
          <Link 
            to="/" 
            className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
          >
            Панель Управления
          </Link>
          <Link 
            to="/monitors" 
            className={`nav-link ${location.pathname === '/monitors' ? 'active' : ''}`}
          >
            процессы
          </Link>
          <Link 
            to="/settings" 
            className={`nav-link ${location.pathname === '/settings' ? 'active' : ''}`}
          >
            Настройки
          </Link>
        </nav>
      </div>
    </header>
  )
}