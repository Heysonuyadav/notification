import {Bell} from 'lucide-react'
import { useNotifications } from '../context/NotificationContex.jsx';

const Navbar = () => {
const {notifications} = useNotifications();

  return (
    <div className='h-14 px-4 flex items-center justify-between bg-emerald-500 text-white'> 
      <h2>Eagle App</h2>
      <div className='relative'>
        <Bell className='h-32'/>
        {notifications.length> 0 &&(
            <span className='absolute -top-2 -right-2 bg-red-500 text-xs px-1 rounded-full'>{notifications.length}</span>
        )}

      </div>
    </div>
  )
}

export default Navbar
