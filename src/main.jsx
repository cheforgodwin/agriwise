import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { LanguageProvider } from './components/layout/LanguageProvider.jsx'
import './styles/variables.css'
import './styles/global.css'
import './styles/responsive.css'
import './styles/utilities.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LanguageProvider>
      <App />
    </LanguageProvider>
  </StrictMode>,
)
