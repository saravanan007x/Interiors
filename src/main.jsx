import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import 'lenis/dist/lenis.css'
import './styles/index.css'
import './styles/animations.css'

// Only add the motion class when the visitor has not asked for reduced motion.
// Reveal elements are hidden in CSS only under this class, so reduced-motion
// users always receive fully visible content.
if (
  typeof window !== 'undefined' &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches
) {
  document.documentElement.classList.add('motion-ok')
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
