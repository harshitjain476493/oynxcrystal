import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './index.css'

// The store admin is a separate app in /admin/ (Decap CMS); never render the shop there.
if (/^\/admin$/.test(window.location.pathname)) window.location.replace('/admin/')

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
