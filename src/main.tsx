import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

// Recarregar a página sempre volta ao início, em vez de retomar a âncora
// ou a posição anterior da rolagem. Links compartilhados com #ancora
// (visitas novas) continuam abrindo na seção certa.
if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual'
}

const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined

if (navigation?.type === 'reload' && window.location.hash) {
  history.replaceState(null, '', window.location.pathname + window.location.search)
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
