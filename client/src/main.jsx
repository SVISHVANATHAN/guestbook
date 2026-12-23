import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import App from './App.jsx';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#2456a6', contrastText: '#ffffff' },
    secondary: { main: '#b04a31' },
    background: { default: '#f5f7fb', paper: '#ffffff' },
    text: { primary: '#17243a', secondary: '#52627a' }
  },
  shape: { borderRadius: 12 },
  typography: {
    fontFamily: '"Inter", "Segoe UI", Arial, sans-serif',
    h1: { fontWeight: 750, letterSpacing: '-0.035em' },
    h2: { fontWeight: 700, letterSpacing: '-0.025em' },
    button: { textTransform: 'none', fontWeight: 650 }
  },
  components: {
    MuiButton: { styleOverrides: { root: { minHeight: 44 } } },
    MuiOutlinedInput: { styleOverrides: { root: { backgroundColor: '#ffffff' } } }
  }
});

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ThemeProvider>
  </React.StrictMode>
);
