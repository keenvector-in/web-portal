import { createTheme } from '@mui/material/styles'
import { C, FONT } from './tokens'

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: C.indigo, dark: '#3730A3', contrastText: '#fff' },
    secondary: { main: C.teal, contrastText: '#fff' },
    background: { default: C.bg, paper: C.card },
    text: { primary: C.text, secondary: C.muted },
    divider: C.line
  },
  shape: { borderRadius: 14 },
  typography: {
    fontFamily: FONT.body,
    h1: { fontFamily: FONT.display, fontWeight: 650, letterSpacing: '-0.045em', lineHeight: 1 },
    h2: { fontFamily: FONT.display, fontWeight: 650, letterSpacing: '-0.04em', lineHeight: 1.04 },
    h3: { fontFamily: FONT.display, fontWeight: 600, letterSpacing: '-0.03em' },
    button: { textTransform: 'none', fontWeight: 600 }
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: { backgroundColor: C.bg, color: C.text, overflowX: 'hidden' },
        'a:focus-visible, button:focus-visible, input:focus-visible': { outline: `3px solid ${C.teal}`, outlineOffset: 3, borderRadius: 8 },
        '@media (prefers-reduced-motion: reduce)': { '*': { scrollBehavior: 'auto !important' } }
      }
    }
  }
})
