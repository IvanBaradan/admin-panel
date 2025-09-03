export default function Dashboard() {
  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>Панель Управления</h1>
          <p>Добро пожаловать в Панель процессинга - ваша панель процессинга системы</p>
        </div>
      </div>
      
      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h3>Статус Системы</h3>
          <div className="status-indicator online">
            <span className="status-dot"></span>
            <span>Все Системы Онлайн</span>
          </div>
        </div>
        
        <div className="dashboard-card">
          <h3>Активные процессы</h3>
          <div className="metric">
            <span className="metric-value">5</span>
            <span className="metric-label">Работающих</span>
          </div>
        </div>
        
        <div className="dashboard-card">
          <h3>Оповещения</h3>
          <div className="metric">
            <span className="metric-value">0</span>
            <span className="metric-label">Активных</span>
          </div>
        </div>
        
        <div className="dashboard-card">
          <h3>Время Работы</h3>
          <div className="metric">
            <span className="metric-value">99.9%</span>
            <span className="metric-label">Последние 30 дней</span>
          </div>
        </div>
      </div>
      
      <div className="recent-activity">
        <h2>Последняя Активность</h2>
        <div className="activity-list">
          <div className="activity-item">
            <span className="activity-time">2 минуты назад</span>
            <span className="activity-message">процесс базы данных запущен</span>
          </div>
          <div className="activity-item">
            <span className="activity-time">1 час назад</span>
            <span className="activity-message">процесс веб-сервера обновлён</span>
          </div>
          <div className="activity-item">
            <span className="activity-time">3 часа назад</span>
            <span className="activity-message">процесс API эндпоинта создан</span>
          </div>
        </div>
      </div>
    </div>
  )
}