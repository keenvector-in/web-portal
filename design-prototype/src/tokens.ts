// KeenVector prototype tokens. Brand colours come from the logo (public/logo-mark.svg):
// blue → indigo → violet gradient with a teal signal. Single source for the MUI theme and every mock.
export const C = {
  ink: '#0A0C1B',
  ink2: '#11142A',
  ink3: '#1A1E3A',
  bg: '#F6F7FB',
  card: '#FFFFFF',
  text: '#0E1226',
  muted: '#575D78',
  line: '#E3E5EF',
  lineDark: 'rgba(255,255,255,.10)',
  blue: '#2563EB',
  indigo: '#4F46E5',
  violet: '#7C3AED',
  teal: '#14B8A6',
  indigoSoft: '#EEF0FF',
  wa: '#25D366',
  waDeep: '#128C7E',
  waBubble: '#DCF8C6',
  ig: '#E1306C',
  mail: '#0EA5E9',
  ok: '#16A34A',
  okSoft: '#DCFCE7',
  warn: '#B45309',
  warnSoft: '#FEF3C7'
} as const

export const GRAD = 'linear-gradient(100deg, #2563EB 0%, #4F46E5 50%, #7C3AED 100%)'
export const GRAD_TEXT = { background: GRAD, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' } as const

export const FONT = {
  display: "'Inter Tight Variable', system-ui, -apple-system, 'Segoe UI', sans-serif",
  body: "'Inter Tight Variable', system-ui, -apple-system, 'Segoe UI', sans-serif",
  mono: "'JetBrains Mono Variable', ui-monospace, SFMono-Regular, Menlo, monospace"
} as const

export const SHADOW = {
  card: '0 1px 2px rgba(14,18,38,.05), 0 14px 36px -14px rgba(14,18,38,.16)',
  float: '0 24px 60px -20px rgba(14,18,38,.38)',
  frame: '0 50px 100px -40px rgba(14,18,38,.5)',
  glow: '0 30px 90px -30px rgba(79,70,229,.6)'
} as const

export const EASE = [0.22, 1, 0.36, 1] as const
