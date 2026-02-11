import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css';

import App from './App.jsx'
import { NotificationProvider } from './context/NotificationContex.jsx';

const userId = '123';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <NotificationProvider userId={userId}>

      <App />

    </NotificationProvider>
  </StrictMode>,
)
