import {useState, createContext, useContext, useMemo} from 'react';
import App from './App';
import AppDrawer from './components/AppDrawer';

// MUI
import {CssBaseline, Snackbar, ThemeProvider, createTheme,} from '@mui/material'
import { deepPurple, grey } from '@mui/material/colors';

// const theme = createTheme({
//   palette: {
//     mode: "dark",
//   }
// })

const AppContext = createContext();

export function useApp () {
  return useContext(AppContext);
}

export default function ThemedApp() {
  const [mode, setMode] = useState("dark");
  
  const [showDrawer, setShowDrawer] = useState(false);
  const [globalMsg, setGlobalMsg] = useState(null);
  const [auth, setAuth] = useState(null);
  
  const [showForm, setShowForm] = useState(false);
  
  
  const theme = useMemo(() => {
    return createTheme({
      palette: {
        mode,
        primary: deepPurple,
        banner : mode === "dark" ? grey[800] : grey[200],
        text:{
          fade:grey[500],
        }
      }
    })
  }, [mode]);
  
  return (
    <ThemeProvider theme={theme}>
      <AppContext.Provider value={{showForm, setShowForm, mode, setMode, auth, setAuth, showDrawer, setShowDrawer, globalMsg, setGlobalMsg}}>
        <App />
        <AppDrawer />
        
        <Snackbar anchorOrigin={{horizontal:"center", vertical:"bottom"}} open={Boolean(globalMsg)} autoHideDuration={5000} onClose={() => setGlobalMsg(null)} message={globalMsg} />
        
        <CssBaseline />
      </AppContext.Provider>
    </ThemeProvider>
  );
}
