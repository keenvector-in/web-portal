import { useEffect, useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { Box, Typography } from '@mui/material'
import { AnimatePresence, motion } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { ScrollTrigger, scrollToTop } from './gsap'
import { C, FONT } from './tokens'
import { Btn, Logo, Wrap } from './ui'

export const PAGES = [
  { to: '/', label: 'Homepage' },
  { to: '/features', label: 'Features' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
  { to: '/previews', label: 'Responsive previews' }
]
const NAV = PAGES.slice(1, 5)

function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [drawer, setDrawer] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40)
    f()
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && setDrawer(false)
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [])
  const link = { font: 'inherit', fontSize: 14.5, fontWeight: 500, color: C.muted, bgcolor: 'transparent', border: 0, cursor: 'pointer', textDecoration: 'none', px: 1.5, py: 1, borderRadius: 2, '&:hover': { color: C.text, bgcolor: 'rgba(18,19,23,255,.06)' } }
  return (
    <Box component="header" sx={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50, bgcolor: '#fff', borderBottom: `1px solid ${scrolled ? C.line : 'transparent'}` }}>
      <Box component="nav" aria-label="Main" sx={{ display: 'flex', alignItems: 'center', gap: 1, maxWidth: 1240, mx: 'auto', boxSizing: 'border-box', height: 68, px: { xs: 2.5, md: 5 } }}>
        <Box component={Link} to="/" aria-label="KeenVector home" sx={{ textDecoration: 'none' }}><Logo /></Box>
        <Box sx={{ flex: 1 }} />
        <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 0.25 }}>
          {NAV.map((p) => <Box key={p.to} component={Link} to={p.to} aria-current={pathname === p.to ? 'page' : undefined} sx={{ ...link, ...(pathname === p.to ? { color: C.text, fontWeight: 650 } : {}) }}>{p.label}</Box>)}
          <Box component="a" href="#/" sx={{ ...link, ml: 1 }}>Log in</Box>
          <Btn href="#/" small>Get started</Btn>
        </Box>
        <Box component="button" aria-label="Open menu" onClick={() => setDrawer(true)} sx={{ display: { xs: 'grid', md: 'none' }, placeItems: 'center', width: 44, height: 44, border: 0, borderRadius: '12px', bgcolor: C.bg, color: C.text, cursor: 'pointer' }}><Menu size={20} /></Box>
      </Box>
      <AnimatePresence>
        {drawer && (
          <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.22 }} style={{ position: 'fixed', inset: 0, background: C.ink, zIndex: 60, padding: 24, pointerEvents: 'auto' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 5 }}>
              <Logo light />
              <Box component="button" aria-label="Close menu" onClick={() => setDrawer(false)} sx={{ width: 44, height: 44, borderRadius: '12px', border: `1px solid ${C.lineDark}`, bgcolor: 'transparent', color: '#fff', display: 'grid', placeItems: 'center' }}><X size={20} /></Box>
            </Box>
            {NAV.map((p, i) => (
              <motion.div key={p.to} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i }}>
                <Box component={Link} to={p.to} onClick={() => setDrawer(false)} sx={{ display: 'block', textDecoration: 'none', py: 1.5, font: 'inherit', fontFamily: FONT.display, fontSize: 34, fontWeight: 650, letterSpacing: '-0.03em', color: '#fff' }}>{p.label}</Box>
              </motion.div>
            ))}
            <Box sx={{ mt: 4 }}><Btn href="#/">Get started</Btn></Box>
          </motion.div>
        )}
      </AnimatePresence>
    </Box>
  )
}

const flink = { color: 'inherit', textDecoration: 'none', '&:hover': { color: '#fff' } }
function Footer() {
  return (
    <Box component="footer" sx={{ bgcolor: C.ink, color: '#fff', pt: { xs: 8, md: 10 }, pb: 4 }}>
      <Wrap>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 4, justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <Box sx={{ maxWidth: 360 }}>
            <Logo light />
            <Typography sx={{ mt: 2.5, color: 'rgba(226,232,255,.65)', lineHeight: 1.6 }}>Every customer conversation in one place, with an AI assistant that answers when you can't.</Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 6, color: 'rgba(226,232,255,.75)', fontSize: 15 }}>
            <Box sx={{ display: 'grid', gap: 1 }}><b style={{ color: '#fff' }}>Product</b>{[['Features', '/features'], ['Pricing', '/pricing'], ['Previews', '/previews']].map(([l, to]) => <Box key={to} component={Link} to={to} sx={flink}>{l}</Box>)}</Box>
            <Box sx={{ display: 'grid', gap: 1 }}><b style={{ color: '#fff' }}>Company</b>{[['About', '/about'], ['Contact', '/contact']].map(([l, to]) => <Box key={to} component={Link} to={to} sx={flink}>{l}</Box>)}<span>Privacy</span><span>Terms</span></Box>
          </Box>
        </Box>
        <Box sx={{ mt: 8, pt: 3, borderTop: `1px solid ${C.lineDark}`, display: 'flex', flexWrap: 'wrap', gap: 2, justifyContent: 'space-between', fontSize: 13, color: 'rgba(226,232,255,.5)' }}>
          <span>© 2026 KeenVector · Meta Tech Provider · Design prototype, sample data only</span>
          <span>Not connected to any live service</span>
        </Box>
      </Wrap>
    </Box>
  )
}

export function Shell() {
  const { pathname } = useLocation()
  useEffect(() => {
    scrollToTop()
    const t = setTimeout(() => ScrollTrigger.refresh(), 120)
    return () => clearTimeout(t)
  }, [pathname])
  return (
    <>
      <Box component="a" href="#main" sx={{ position: 'absolute', left: -999, '&:focus': { left: 12, top: 12, zIndex: 99, bgcolor: '#fff', p: 1.5, borderRadius: 2 } }}>Skip to content</Box>
      <Nav />
      <Box component="main" id="main"><Outlet /></Box>
      <Footer />
    </>
  )
}
