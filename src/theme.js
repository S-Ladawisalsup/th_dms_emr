import { createTheme } from '@mui/material/styles'

// MUI theme matched to the rest of the app: Kanit font, AdminLTE 2 colours, 4px corners.
// MUI menus are drawn as HTML (not native OS pop-ups), so the font applies everywhere.
const theme = createTheme({
  typography: {
    fontFamily: 'Kanit, sans-serif',
    fontWeightRegular: 300,
    fontSize: 14,
  },
  palette: {
    primary: { main: '#3c8dbc', dark: '#367fa9' },
    success: { main: '#00a65a' },
    warning: { main: '#f39c12' },
    error: { main: '#dd4b39' },
  },
  shape: { borderRadius: 4 },
})

export default theme
