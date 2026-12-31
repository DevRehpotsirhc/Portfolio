import { DarkmodeProvider } from './context/DarkmodeContext.jsx'
import { LanguageProvider } from './context/LanguageContext.jsx'
import { createRoot } from 'react-dom/client'
import { StrictMode } from 'react'
import App from './App.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <DarkmodeProvider>
      <LanguageProvider>
        <App />
      </LanguageProvider>
    </DarkmodeProvider>
  </StrictMode>
)