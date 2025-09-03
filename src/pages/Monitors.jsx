export default function Monitors() {
  const monitors = [
    { id: 1, name: 'Веб-Сервер', url: 'https://example.com', status: 'online', responseTime: '145мс' },
    { id: 2, name: 'База Данных', url: 'db.example.com:5432', status: 'online', responseTime: '23мс' },
    { id: 3, name: 'API Шлюз', url: 'https://api.example.com', status: 'online', responseTime: '67мс' },
    { id: 4, name: 'Redis Кэш', url: 'redis.example.com:6379', status: 'warning', responseTime: '234мс' },
    { id: 5, name: 'CDN', url: 'https://cdn.example.com', status: 'online', responseTime: '89мс' }
  ]

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>Процессы</h1>
          <p>Управляйте и просматривайте все ваши системные процессы</p>
        </div>
        <button className="btn btn-primary">Добавить Новый процесс</button>
      </div>
      
      <div className="monitors-grid">
        {monitors.map(monitor => (
          <div key={monitor.id} className="monitor-card">
            <div className="monitor-header">
              <h3>{monitor.name}</h3>
              <span className={`status-badge status-${monitor.status}`}>
                {monitor.status === 'online' ? 'онлайн' : monitor.status === 'warning' ? 'предупреждение' : 'офлайн'}
              </span>
            </div>
            <div className="monitor-details">
              <p><strong>URL:</strong> {monitor.url}</p>
              <p><strong>Время Отклика:</strong> {monitor.responseTime}</p>
            </div>
            <div className="monitor-actions">
              <button className="btn btn-sm">Изменить</button>
              <button className="btn btn-sm btn-secondary">Посмотреть Логи</button>
              <button className="btn btn-sm btn-danger">Удалить</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}