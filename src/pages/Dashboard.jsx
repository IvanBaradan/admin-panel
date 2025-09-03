export default function Dashboard() {
  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome to Monitor Panel - Your system monitoring dashboard</p>
        </div>
      </div>
      
      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h3>System Status</h3>
          <div className="status-indicator online">
            <span className="status-dot"></span>
            <span>All Systems Online</span>
          </div>
        </div>
        
        <div className="dashboard-card">
          <h3>Active Monitors</h3>
          <div className="metric">
            <span className="metric-value">5</span>
            <span className="metric-label">Running</span>
          </div>
        </div>
        
        <div className="dashboard-card">
          <h3>Alerts</h3>
          <div className="metric">
            <span className="metric-value">0</span>
            <span className="metric-label">Active</span>
          </div>
        </div>
        
        <div className="dashboard-card">
          <h3>Uptime</h3>
          <div className="metric">
            <span className="metric-value">99.9%</span>
            <span className="metric-label">Last 30 days</span>
          </div>
        </div>
      </div>
      
      <div className="recent-activity">
        <h2>Recent Activity</h2>
        <div className="activity-list">
          <div className="activity-item">
            <span className="activity-time">2 minutes ago</span>
            <span className="activity-message">Database monitor started</span>
          </div>
          <div className="activity-item">
            <span className="activity-time">1 hour ago</span>
            <span className="activity-message">Web server monitor updated</span>
          </div>
          <div className="activity-item">
            <span className="activity-time">3 hours ago</span>
            <span className="activity-message">API endpoint monitor created</span>
          </div>
        </div>
      </div>
    </div>
  )
}