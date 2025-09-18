import { createTheme } from '@mui/material/styles'

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#2D6A4F' },     // accent from your earlier build
    secondary: { main: '#40916C' },
    text: {
      primary: '#1F2328',
      secondary: '#5B6470'
    },
    background: {
      default: '#F7F7F7',
      paper: '#FFFFFF'
    },
    divider: 'rgba(0,0,0,0.08)'
  },
  shape: { borderRadius: 12 },
  typography: {
    fontFamily: ['Inter','Roboto','system-ui','Arial','sans-serif'].join(','),
    h1: { fontWeight: 700, letterSpacing: -0.5, fontSize: 'clamp(1.75rem, 2.5vw, 2.5rem)' },
    h2: { fontWeight: 700, letterSpacing: -0.4, fontSize: 'clamp(1.5rem, 2vw, 2rem)' },
    h3: { fontWeight: 700, letterSpacing: -0.2, fontSize: 'clamp(1.25rem, 1.5vw, 1.5rem)' },
    body1: { lineHeight: 1.7 }
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { borderRadius: 999, paddingInline: 18 }
      }
    },
    MuiCard: {
      styleOverrides: {
        root: { borderRadius: 16, boxShadow: '0 10px 30px rgba(0,0,0,0.10)' }
      }
    },
    MuiContainer: {
      defaultProps: { maxWidth: false }
    }
  }
})

export default theme
