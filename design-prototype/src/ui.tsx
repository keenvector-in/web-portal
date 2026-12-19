import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Box, Typography } from '@mui/material'
import { motion } from 'motion/react'
import { ArrowRight, AtSign, Camera as Instagram, Globe, Mail, MessageCircle } from 'lucide-react'
import { C, FONT, GRAD, SHADOW } from './tokens'

export const Wrap = ({ children, sx }: { children: ReactNode; sx?: object }) => (
  <Box sx={{ maxWidth: 1240, mx: 'auto', px: { xs: 2.5, md: 5 }, width: '100%', boxSizing: 'border-box', ...sx }}>{children}</Box>
)

export const Eyebrow = ({ children, light }: { children: ReactNode; light?: boolean }) => (
  <Typography sx={{ fontFamily: FONT.mono, fontSize: 12.5, fontWeight: 500, letterSpacing: '.08em', textTransform: 'uppercase', color: light ? '#A5B4FC' : C.indigo, mb: 2.5 }}>{children}</Typography>
)

export const Display = ({ children, size = 'lg', light, sx, component = 'h2' }: { children: ReactNode; size?: 'xl' | 'lg' | 'md'; light?: boolean; sx?: object; component?: 'h1' | 'h2' | 'h3' }) => {
  const fs = { xl: 'clamp(44px, 6.4vw, 96px)', lg: 'clamp(34px, 4.6vw, 62px)', md: 'clamp(26px, 3vw, 40px)' }[size]
  return (
    <Typography component={component} sx={{ fontFamily: FONT.display, fontWeight: 650, fontSize: fs, lineHeight: 1.02, letterSpacing: '-0.045em', color: light ? '#fff' : C.text, m: 0, textWrap: 'balance', ...sx }}>
      {children}
    </Typography>
  )
}

export const Lead = ({ children, light, sx }: { children: ReactNode; light?: boolean; sx?: object }) => (
  <Typography sx={{ fontSize: { xs: 17, md: 19 }, lineHeight: 1.6, color: light ? 'rgba(226,232,255,.72)' : C.muted, maxWidth: 580, ...sx }}>{children}</Typography>
)

/** Headline whose lines slide up out of a mask: GSAP animates every `.rl`. */
export const RevealLines = ({ lines, size = 'xl', light }: { lines: ReactNode[]; size?: 'xl' | 'lg' | 'md'; light?: boolean }) => (
  <Display component="h1" size={size} light={light}>
    {lines.map((l, i) => (
      <Box key={i} component="span" sx={{ display: 'block', overflow: 'hidden', pb: '.1em', mb: '-.1em' }}>
        <Box component="span" className="rl" sx={{ display: 'block' }}>{l}</Box>
      </Box>
    ))}
  </Display>
)

type BtnProps = { children: ReactNode; href?: string; onClick?: () => void; kind?: 'primary' | 'light' | 'ghost' | 'ghostLight'; arrow?: boolean; small?: boolean }
const BTN = {
  primary: { bg: C.indigo, hover: '#4338CA', fg: '#fff', bd: 'transparent' },
  light: { bg: '#fff', hover: '#E0E7FF', fg: C.text, bd: 'transparent' },
  ghost: { bg: 'rgba(79,70,229,0)', hover: 'rgba(79,70,229,.08)', fg: C.text, bd: C.line },
  ghostLight: { bg: 'rgba(255,255,255,0)', hover: 'rgba(255,255,255,.08)', fg: '#fff', bd: 'rgba(255,255,255,.22)' }
}
/** Motion for React button: lift on hover, press on tap, arrow nudges forward. */
export function Btn({ children, href, onClick, kind = 'primary', arrow = true, small }: BtnProps) {
  const t = BTN[kind]
  const Tag: any = href ? motion.a : motion.button
  return (
    <Tag
      href={href}
      onClick={onClick}
      type={href ? undefined : 'button'}
      initial="rest"
      animate="rest"
      whileHover="hover"
      whileTap="tap"
      variants={{ rest: { scale: 1, backgroundColor: t.bg }, hover: { scale: 1.03, backgroundColor: t.hover }, tap: { scale: 0.97 } }}
      transition={{ type: 'spring', stiffness: 420, damping: 28 }}
      style={{ display: 'inline-flex', alignItems: 'center', gap: 10, border: `1px solid ${t.bd}`, color: t.fg, padding: small ? '9px 16px' : '14px 24px', borderRadius: 12, font: `600 ${small ? 14 : 16}px ${FONT.body}`, cursor: 'pointer', textDecoration: 'none', whiteSpace: 'nowrap', boxShadow: kind === 'primary' ? '0 10px 30px -10px rgba(79,70,229,.8), inset 0 1px 0 rgba(255,255,255,.2)' : 'none' }}
    >
      {children}
      {arrow && (
        <motion.span variants={{ rest: { x: 0 }, hover: { x: 4 } }} style={{ display: 'inline-flex' }}>
          <ArrowRight size={small ? 16 : 18} aria-hidden />
        </motion.span>
      )}
    </Tag>
  )
}

/** Renders children at a fixed design size and scales them to the container's width (no reflow, like a screenshot). */
export function Scaled({ w, h, children, sx }: { w: number; h: number; children: ReactNode; sx?: object }) {
  const ref = useRef<HTMLDivElement>(null)
  const [s, setS] = useState(0.5)
  useEffect(() => {
    const el = ref.current!
    const f = () => setS(el.clientWidth / w || 0.5)
    f()
    const ro = new ResizeObserver(f)
    ro.observe(el)
    return () => ro.disconnect()
  }, [w])
  return (
    <Box ref={ref} sx={{ width: '100%', aspectRatio: `${w} / ${h}`, position: 'relative', overflow: 'hidden', ...sx }}>
      <Box sx={{ width: w, height: h, transform: `scale(${s})`, transformOrigin: 'top left', position: 'absolute', top: 0, left: 0 }}>{children}</Box>
    </Box>
  )
}

export const BrowserFrame = ({ url, children, sx, dark }: { url: string; children: ReactNode; sx?: object; dark?: boolean }) => (
  <Box sx={{ bgcolor: dark ? C.ink2 : '#fff', borderRadius: '16px', overflow: 'hidden', boxShadow: SHADOW.frame, border: `1px solid ${dark ? C.lineDark : C.line}`, ...sx }}>
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, px: 2, height: 38, bgcolor: dark ? '#0E1124' : '#F1F2F8', borderBottom: `1px solid ${dark ? C.lineDark : C.line}` }}>
      {['#FF6058', '#FFBD2E', '#28C941'].map((c) => <Box key={c} sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: c, opacity: 0.9 }} />)}
      <Box sx={{ flex: 1, mx: 2, maxWidth: 360, height: 22, borderRadius: 11, bgcolor: dark ? 'rgba(255,255,255,.06)' : '#fff', color: dark ? 'rgba(255,255,255,.55)' : C.muted, fontSize: 12, display: 'flex', alignItems: 'center', px: 1.5, overflow: 'hidden', whiteSpace: 'nowrap' }}>{url}</Box>
    </Box>
    {children}
  </Box>
)

export const PhoneFrame = ({ children, sx }: { children: ReactNode; sx?: object }) => (
  <Box sx={{ bgcolor: '#05060E', borderRadius: '40px', p: '9px', boxShadow: SHADOW.frame, ...sx }}>
    <Box sx={{ borderRadius: '32px', overflow: 'hidden', bgcolor: '#fff', position: 'relative' }}>
      <Box sx={{ position: 'absolute', top: 8, left: '50%', width: 80, height: 20, ml: '-40px', bgcolor: '#05060E', borderRadius: 10, zIndex: 3 }} />
      {children}
    </Box>
  </Box>
)

type Tone = 'indigo' | 'ok' | 'warn' | 'grey' | 'dark' | 'teal'
export const Badge = ({ children, tone = 'indigo' }: { children: ReactNode; tone?: Tone }) => {
  const m = { indigo: [C.indigoSoft, '#3730A3'], ok: [C.okSoft, '#166534'], warn: [C.warnSoft, C.warn], grey: ['#EEF0F5', '#3B4160'], dark: [C.ink, '#fff'], teal: ['#CCFBF1', '#0F766E'] }[tone]
  return <Box component="span" sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5, px: 1.1, py: '3px', borderRadius: 99, fontSize: 12, fontWeight: 600, bgcolor: m[0], color: m[1], whiteSpace: 'nowrap' }}>{children}</Box>
}

export const SectionHead = ({ eyebrow, title, text, light, center }: { eyebrow: string; title: ReactNode; text?: ReactNode; light?: boolean; center?: boolean }) => (
  <Box sx={{ textAlign: center ? 'center' : 'left', mb: { xs: 5, md: 8 }, mx: center ? 'auto' : 0, maxWidth: center ? 780 : 'none' }}>
    <Eyebrow light={light}>{eyebrow}</Eyebrow>
    <Display light={light} sx={{ maxWidth: center ? 'none' : 820 }}>{title}</Display>
    {text && <Lead light={light} sx={{ mt: 3, mx: center ? 'auto' : 0 }}>{text}</Lead>}
  </Box>
)

export type Channel = 'whatsapp' | 'instagram' | 'web' | 'email'
export const CHANNEL: Record<Channel, { label: string; color: string; Icon: typeof MessageCircle }> = {
  whatsapp: { label: 'WhatsApp', color: C.wa, Icon: MessageCircle },
  instagram: { label: 'Instagram', color: C.ig, Icon: Instagram },
  web: { label: 'Website chat', color: C.indigo, Icon: Globe },
  email: { label: 'Email', color: C.mail, Icon: Mail }
}
/** A small round channel glyph in the channel's colour. */
export const ChannelDot = ({ ch, size = 22 }: { ch: Channel; size?: number }) => {
  const { color, Icon } = CHANNEL[ch]
  return (
    <Box component="span" sx={{ width: size, height: size, flex: 'none', borderRadius: '50%', bgcolor: color, color: '#fff', display: 'inline-grid', placeItems: 'center' }}>
      <Icon size={size * 0.58} strokeWidth={2.4} />
    </Box>
  )
}

export const Logo = ({ light }: { light?: boolean }) => (
  <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, color: light ? '#fff' : C.text }}>
    <Box component="img" src="./logo-mark.svg" alt="" sx={{ width: 32, height: 32 }} />
    <Typography component="span" sx={{ fontFamily: FONT.display, fontSize: 21, fontWeight: 650, letterSpacing: '-0.03em' }}>
      keen<Box component="span" sx={{ background: light ? 'linear-gradient(100deg, #60A5FA, #A78BFA)' : GRAD, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>vector</Box>
    </Typography>
  </Box>
)

export const Mono = ({ children, sx }: { children: ReactNode; sx?: object }) => <Box component="span" sx={{ fontFamily: FONT.mono, fontSize: '0.92em', ...sx }}>{children}</Box>
export { AtSign }
