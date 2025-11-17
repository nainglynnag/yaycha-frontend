import React from "react";
import { useApp } from "../ThemedApp";

// MUI Components
import { AppBar, Box, IconButton, Toolbar, Typography } from "@mui/material";

// MUI Icons
import {
  Menu as MenuIcon,
  Add as AddIcon,
  LightMode as LightModeIcon,
  DarkMode as DarkModeIcon,
  Search as SearchIcon,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

export default function Header() {
  const { showDrawer, setShowDrawer, showForm, setShowForm, mode, setMode } = useApp();
  
  const navigate = useNavigate();

  return (
    <AppBar position="static">
      <Toolbar>
        <IconButton onClick={() => setShowDrawer(!showDrawer)} color="inherit" edge="start">
          <MenuIcon />
        </IconButton>

        <Typography sx={{ flexGrow: 1, ml: 2 }}>Yaycha</Typography>

        <Box>
          <IconButton color="inherit" onClick={() => setShowForm(!showForm)}>
            <AddIcon />
          </IconButton>
          
          <IconButton color="inherit" onClick={()=>navigate("/search")}>
            <SearchIcon />
          </IconButton>

          {mode === "dark" ? (
            <IconButton
              color="inherit"
              edge="end"
              onClick={() => setMode("light")}
            >
              <LightModeIcon />
            </IconButton>
          ) : (
            <IconButton
              color="inherit"
              edge="end"
              onClick={() => setMode("dark")}
            >
              <DarkModeIcon />
            </IconButton>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
}
