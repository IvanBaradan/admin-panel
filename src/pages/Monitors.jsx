export default function Monitors() {
  const monitors = [
    { id: 1, name: 'Web Server', url: 'https://example.com', status: 'online', responseTime: '145ms' },
    { id: 2, name: 'Database', url: 'db.example.com:5432', status: 'online', responseTime: '23ms' },
    { id: 3, name: 'API Gateway', url: 'https://api.example.com', status: 'online', responseTime: '67ms' },
    { id: 4, name: 'Redis Cache', url: 'redis.example.com:6379', status: 'warning', responseTime: '234ms' },
    { id: 5, name: 'CDN', url: 'https://cdn.example.com', status: 'online', responseTime: '89ms' }
  ]

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>Monitors</h1>
          <p>Manage and view all your system monitors</p>
        </div>
        <button className="btn btn-primary">Add New Monitor</button>
      </div>
      
      <div className="monitors-grid">
        {monitors.map(monitor => (
          <div key={monitor.id} className="monitor-card">
            <div className="monitor-header">
              <h3>{monitor.name}</h3>
              <span className={`status-badge status-${monitor.status}`}>
                {monitor.status}
              </span>
            </div>
            <div className="monitor-details">
              <p><strong>URL:</strong> {monitor.url}</p>
              <p><strong>Response Time:</strong> {monitor.responseTime}</p>
            </div>
            <div className="monitor-actions">
              <button className="btn btn-sm">Edit</button>
              <button className="btn btn-sm btn-secondary">View Logs</button>
              <button className="btn btn-sm btn-danger">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}