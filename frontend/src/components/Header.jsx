import Icon from './Icon.jsx'

export default function Header({ title, subtitle, onNotifications, hasUnresolvedNotifications }) {
  return (
    <header className="topbar">
      <div className="page-heading">
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
      <div className="topbar-actions">
        <button
          className={`icon-button notification-button${hasUnresolvedNotifications ? ' has-unresolved' : ''}`}
          onClick={onNotifications}
          aria-label="Buka notifikasi"
        >
          <Icon name="bell" size={20} />
          {hasUnresolvedNotifications && <span className="notification-unread-dot" />}
        </button>
      </div>
    </header>
  )
}
