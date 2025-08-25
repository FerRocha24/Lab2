import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './CounterApp.css'
import './index.css'
import { CounterApp } from './CounterApp.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CounterApp 
      value={0}
    />
  </StrictMode>,
)