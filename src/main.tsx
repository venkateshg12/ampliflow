import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/inter'
import '@fontsource-variable/geist-mono'
import './index.css'
import { startNavigation } from './router/navigation'
import { prefetch, routeOf } from './router/routes'
import Shell from './router/Shell'

// Start fetching this page's code straight away, in parallel with React starting up.
prefetch(routeOf(location.pathname))
startNavigation()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Shell />
  </StrictMode>,
)
