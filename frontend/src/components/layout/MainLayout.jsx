import { useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from '../Header.jsx'
import NotificationPopover from '../NotificationPopover.jsx'

const initialNotifications = [
  {
    id: 1,
    station: 'Station 2',
    message: 'Nilai TDS > 300 mg/L',
    createdAt: '30 Nov 2026, 18.00',
    resolved: false,
  },
]

export default function MainLayout() {
  const { pathname } = useLocation()
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [notifications, setNotifications] = useState(initialNotifications)
  const isManaging = pathname !== '/stations' && pathname !== '/stations/'

  function resolveNotification(notificationId) {
    setNotifications((current) => current.map((notification) => notification.id === notificationId
      ? { ...notification, resolved: true }
      : notification))
  }

  return (
    <div className="app-shell">
      <Header
        title={isManaging ? 'Tambah Water Refill Station' : 'Smart Water Quality UNPAR'}
        subtitle={isManaging ? '' : 'Sistem pemantauan kualitas air water refill station'}
        onNotifications={() => setNotificationsOpen((open) => !open)}
        hasUnresolvedNotifications={notifications.some((notification) => !notification.resolved)}
      />
      <Outlet />
      {notificationsOpen && (
        <NotificationPopover
          notifications={notifications}
          onResolve={resolveNotification}
          onClose={() => setNotificationsOpen(false)}
        />
      )}
    </div>
  )
}
