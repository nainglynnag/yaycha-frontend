import {useState, createContext, useContext, useMemo, useEffect} from 'react';
// import App from './App';
// import AppDrawer from './components/AppDrawer';

// MUI
import {CssBaseline, Snackbar, ThemeProvider, createTheme,} from '@mui/material'
import { deepPurple, grey } from '@mui/material/colors';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { QueryClientProvider, QueryClient } from '@tanstack/react-query';

import Template from './Template';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Comments from './pages/Comments';
import Profile from './pages/Profile';
import Likes from './pages/Likes';

import { fetchVerify } from './libs/fetcher';
import Search from './pages/Search';
import Notis from './pages/Notis';
import AppSocket from './AppSocket';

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
      {
        path: "/login",
        element: <Login />
      },
      {
        path: "/register",
        element: <Register />
      },
      {
        path: "/comments/:id",
        element: <Comments />
      },
      {
        path: "/profile/:id",
        element: <Profile />
      },
      {
        path: "/likes/:id/:type",
        element: <Likes />
      },
      {
        path: "/search",
        element: <Search />
      },
      {
        path: "/notis",
        element: <Notis />
      },
    ]
  }
]);

export const queryClient = new QueryClient();

export default function ThemedApp() {
  const [mode, setMode] = useState("dark");
  
  const [showDrawer, setShowDrawer] = useState(false);
  const [globalMsg, setGlobalMsg] = useState(null);
  const [auth, setAuth] = useState(null);
  
  const [showForm, setShowForm] = useState(false);
  
  
  useEffect(() => {
    fetchVerify().then(user => {
      if (user) setAuth(user);
    });
  }, []);
  
  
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
        
        <QueryClientProvider client={queryClient}>
          <RouterProvider router={router} />
          <AppSocket />
        </QueryClientProvider>
        
        <CssBaseline />
      </AppContext.Provider>
    </ThemeProvider>
  );
}
