export default function Settings() {
  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>Настройки</h1>
          <p>Настройте параметры панели процессинга</p>
        </div>
      </div>
      
      <div className="settings-grid">
        <div className="settings-section">
          <h2>Общие Настройки</h2>
          <div className="form-group">
            <label htmlFor="refresh-interval">Интервал Обновления</label>
            <select id="refresh-interval" className="form-control">
              <option value="30">30 секунд</option>
              <option value="60">1 минута</option>
              <option value="300">5 минут</option>
              <option value="600">10 минут</option>
            </select>
          </div>
          
          <div className="form-group">
            <label htmlFor="theme">Тема</label>
            <select id="theme" className="form-control">
              <option value="light">Светлая</option>
              <option value="dark">Тёмная</option>
              <option value="auto">Автоматически</option>
            </select>
          </div>
        </div>
        
        <div className="settings-section">
          <h2>Уведомления</h2>
          <div className="form-group">
            <label className="checkbox-label">
              <input type="checkbox" defaultChecked />
              <span>Уведомления по электронной почте</span>
            </label>
          </div>
          
          <div className="form-group">
            <label className="checkbox-label">
              <input type="checkbox" defaultChecked />
              <span>Уведомления в браузере</span>
            </label>
          </div>
          
          <div className="form-group">
            <label htmlFor="email">Адрес электронной почты</label>
            <input
              type="email"
              id="email"
              className="form-control"
              placeholder="your@email.com"
            />
          </div>
        </div>
        
        <div className="settings-section">
          <h2>Конфигурация API</h2>
          <div className="form-group">
            <label htmlFor="api-key">API Ключ</label>
            <input
              type="password"
              id="api-key"
              className="form-control"
              placeholder="Введите ваш API ключ"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="api-endpoint">API Эндпоинт</label>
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
        <button className="btn btn-primary">Сохранить Настройки</button>
        <button className="btn btn-secondary">Сбросить к Настройкам по Умолчанию</button>
      </div>
    </div>
  )
}