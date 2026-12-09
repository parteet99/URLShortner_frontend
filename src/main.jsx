import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
      <Toaster toastOptions={{style:{background:'var(--color-white)',color:'var(--color-slate-900)'}}} position='top-right' />
    </BrowserRouter>
  </StrictMode>,
)
