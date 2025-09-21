import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import BusPage from './page/page.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BusPage/>
    
  </StrictMode>,
)
