export default function Settings() {
  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>Settings</h1>
          <p>Configure your monitor panel settings</p>
        </div>
      </div>
      
      <div className="settings-grid">
        <div className="settings-section">
          <h2>General Settings</h2>
          <div className="form-group">
            <label htmlFor="refresh-interval">Refresh Interval</label>
            <select id="refresh-interval" className="form-control">
              <option value="30">30 seconds</option>
              <option value="60">1 minute</option>
              <option value="300">5 minutes</option>
              <option value="600">10 minutes</option>
            </select>
          </div>
          
          <div className="form-group">
            <label htmlFor="theme">Theme</label>
            <select id="theme" className="form-control">
              <option value="light">Light</option>
              <option value="dark">Dark</option>
              <option value="auto">Auto</option>
            </select>
          </div>
        </div>
        
        <div className="settings-section">
          <h2>Notifications</h2>
          <div className="form-group">
            <label className="checkbox-label">
              <input type="checkbox" defaultChecked />
              <span>Email notifications</span>
            </label>
          </div>
          
          <div className="form-group">
            <label className="checkbox-label">
              <input type="checkbox" defaultChecked />
              <span>Browser notifications</span>
            </label>
          </div>
          
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              className="form-control"
              placeholder="your@email.com"
            />
          </div>
        </div>
        
        <div className="settings-section">
          <h2>API Configuration</h2>
          <div className="form-group">
            <label htmlFor="api-key">API Key</label>
            <input
              type="password"
              id="api-key"
              className="form-control"
              placeholder="Enter your API key"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="api-endpoint">API Endpoint</label>
            <input
              type="url"
              id="api-endpoint"
              className="form-control"
              placeholder="https://api.example.com"
            />
          </div>
        </div>
      </div>
      
      <div className="settings-actions">
        <button className="btn btn-primary">Save Settings</button>
        <button className="btn btn-secondary">Reset to Defaults</button>
      </div>
    </div>
  )
}