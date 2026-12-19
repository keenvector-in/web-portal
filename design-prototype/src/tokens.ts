// KeenVector prototype tokens. Brand colours come from the logo (public/logo-mark.svg):
// blue → indigo → violet gradient with a teal signal. Single source for the MUI theme and every mock.
export const C = {
  ink: '#121317',
  ink2: '#1C1E24',
  ink3: '#2A2D35',
  bg: '#F1F2F4',
  card: '#FFFFFF',
  text: '#121317',
  muted: '#5B5E68',
  line: '#E2E4E8',
  lineDark: 'rgba(255,255,255,.10)',
  blue: '#4346EF',
  indigo: '#4346EF',
  violet: '#4346EF',
  teal: '#1B8A4B',
  indigoSoft: '#ECECFE',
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

// The logo mark keeps its gradient; the page itself uses the flat brand colour (matches the business admin app).
export const GRAD = '#4346EF'
export const GRAD_TEXT = {} as const

export const FONT = {
  display: "'Schibsted Grotesk Variable', system-ui, -apple-system, 'Segoe UI', sans-serif",
  body: "'Schibsted Grotesk Variable', system-ui, -apple-system, 'Segoe UI', sans-serif",
  // code samples only
  mono: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
} as const

export const SHADOW = {
  card: '0 1px 2px rgba(18,19,23,.06)',
  float: '0 2px 8px rgba(18,19,23,.10)',
  frame: '0 1px 3px rgba(18,19,23,.08)',
  glow: 'none'
} as const

export const EASE = [0.22, 1, 0.36, 1] as const
