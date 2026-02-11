import React from 'react'
import { useNotifications } from '../context/NotificationContex.jsx';


const Notiffication = () => {
  const { notifications } = useNotifications();

  if (!notifications || notifications.length === 0) return <p>No notifications</p>;
  return (
  <div className="p-4">
      <h2 className="font-bold mb-2">Notifications</h2>
      {notifications.length === 0 ? (
        <p>No notifications yet</p>
      ) : (
        <ul className="space-y-2">
          {notifications.map((n, i) => (
            <li key={i} className="bg-emerald-100 p-2 rounded shadow">
              {n.message}
            </li>
          ))}
        </ul>
      )}
    </div>

  )
}

export default Notiffication;
