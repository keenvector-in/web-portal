import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter, Route, Routes } from 'react-router-dom'
import { CssBaseline, ThemeProvider } from '@mui/material'
import { MotionConfig } from 'motion/react'
import '@fontsource-variable/schibsted-grotesk'
import '@fontsource-variable/inter-tight' // logo wordmark only
import { theme } from './theme'
import { Shell } from './Shell'
import { Home } from './Home'
import { Previews } from './Previews'
import { About, ContactPage, Features, Pricing } from './Pages'

// Render once the bundled fonts are in (capped at 800 ms), so the font swap can't re-wrap headlines
// and shift the page after first paint.
const fonts = ["400 1em 'Schibsted Grotesk Variable'", "800 1em 'Schibsted Grotesk Variable'", "650 1em 'Inter Tight Variable'"].map((f) => document.fonts.load(f))
Promise.race([Promise.all(fonts), new Promise((r) => setTimeout(r, 800))]).finally(() => createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <MotionConfig reducedMotion="user">
        <HashRouter>
          <Routes>
            <Route element={<Shell />}>
              <Route index element={<Home />} />
              <Route path="features" element={<Features />} />
              <Route path="pricing" element={<Pricing />} />
              <Route path="about" element={<About />} />
              <Route path="contact" element={<ContactPage />} />
              <Route path="previews" element={<Previews />} />
            </Route>
          </Routes>
        </HashRouter>
      </MotionConfig>
    </ThemeProvider>
  </StrictMode>
))
