import Icon from './Icon.jsx'

export default function NotificationPopover({ notifications, onResolve, onClose }) {
  return (
    <div className="popover-backdrop" onClick={onClose}>
      <section
        className="notification-popover"
        role="dialog"
        aria-label="Notifikasi"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="popover-heading">
          <Icon name="bell" size={19} />
          <strong>Notifikasi</strong>
          {notifications.some((notification) => !notification.resolved) && (
            <span className="unresolved-count">
              {notifications.filter((notification) => !notification.resolved).length} belum selesai
            </span>
          )}
        </div>
        {notifications.map((notification) => (
          <article className={`popover-item${notification.resolved ? ' resolved' : ''}`} key={notification.id}>
            <span className="notification-marker">
              <Icon name={notification.resolved ? 'check' : 'alert'} size={18} />
            </span>
            <div className="notification-content">
              <strong>{notification.station}</strong>
              <p>{notification.message}</p>
              <small>{notification.createdAt}</small>
              <button
                type="button"
                className="resolve-notification"
                disabled={notification.resolved}
                onClick={() => onResolve(notification.id)}
              >
                <Icon name="check" size={14} />
                {notification.resolved ? 'Sudah diselesaikan' : 'Tandai selesai'}
              </button>
            </div>
          </article>
        ))}
        {notifications.length === 0 && <p className="empty-notifications">Tidak ada notifikasi.</p>}
      </section>
    </div>
  )
}
