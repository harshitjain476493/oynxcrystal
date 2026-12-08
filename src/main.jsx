import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './index.css'

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '')

// The store admin is a separate app in /admin/ (Sveltia CMS); never render the shop there.
if (window.location.pathname === `${BASE}/admin`) window.location.replace(`${BASE}/admin/`)

// GitHub Pages has no server-side rewrites: 404.html sends unknown paths here as ?p=/path; restore them.
const restore = new URLSearchParams(window.location.search).get('p')
if (restore && restore.startsWith('/')) window.history.replaceState(null, '', BASE + restore)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter basename={BASE || '/'}>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
