import {useState, createContext, useContext, useMemo} from 'react';
// import App from './App';
// import AppDrawer from './components/AppDrawer';

// MUI
import {CssBaseline, Snackbar, ThemeProvider, createTheme,} from '@mui/material'
import { deepPurple, grey } from '@mui/material/colors';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Template from './Template';
import Home from './pages/Home';

// const theme = createTheme({
//   palette: {
//     mode: "dark",
//   }
// })

const AppContext = createContext();

export function useApp () {
  return useContext(AppContext);
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <Template />,
    children: [
      {
        path: "/",
        element: <Home />
      },
    ]
  }
])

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
        
        <RouterProvider router={router} />
        
        <CssBaseline />
      </AppContext.Provider>
    </ThemeProvider>
  );
}
