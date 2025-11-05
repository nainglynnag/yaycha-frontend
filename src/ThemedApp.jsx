import {useState, createContext, useContext} from 'react';
import App from './App';

// MUI
import {CssBaseline, ThemeProvider, createTheme,} from '@mui/material'

const theme = createTheme({
  palette: {
    mode: "dark",
  }
})

const AppContext = createContext();

export function useApp () {
  return useContext(AppContext);
}

export default function ThemedApp() {
  // const [mode, setMode] = useState("dark");
  
  const [showForm, setShowForm] = useState(false);
  
  return (
    <ThemeProvider theme={theme}>
      <AppContext.Provider value={{showForm, setShowForm}}>
        <App />
        <CssBaseline />
      </AppContext.Provider>
    </ThemeProvider>
  );
}
