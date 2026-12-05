import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Send the login token with every call to our API
const originalFetch = window.fetch
window.fetch = (url, options = {}) => {
  const token = localStorage.getItem('token')
  const target = String(url)
  if (token && (target.startsWith('https://api.syrotech.com/') || target.startsWith('http://localhost:3001/'))) {
    const headers = new Headers(options.headers || {})
    headers.set('Authorization', `Bearer ${token}`)
    options = { ...options, headers }
  }
  return originalFetch(url, options)
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
