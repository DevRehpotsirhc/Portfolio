import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { DarkmodeProvider } from './context/DarkmodeContext.jsx'
import { LanguageProvider } from './context/LanguageContext.jsx'
import { Page } from './pages/Page.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <DarkmodeProvider>
      <LanguageProvider>
        <Page />
      </LanguageProvider>
    </DarkmodeProvider>
  </StrictMode>
)
