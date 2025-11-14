import React from "react";
import { useApp } from "../ThemedApp";

import {
  Home as HomeIcon,
  Person as ProfileIcon,
  Logout as LogoutIcon,
  PersonAdd as RegisterIcon,
  Login as LoginIcon,
} from "@mui/icons-material";

import { Avatar, Box, Divider, Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Typography } from "@mui/material";

import { deepPurple } from "@mui/material/colors";
import { useNavigate } from "react-router-dom";

export default function AppDrawer() {
  const navigate = useNavigate();
  const { showDrawer, setShowDrawer, auth, setAuth, setGlobalMsg } = useApp();
  
  return (
    <div>
      <Drawer open={showDrawer} onClose={() => setShowDrawer(false)} >
        
        <Box sx={{
          mb: 6,
          width: 300,
          height: 140,
          bgcolor: "banner",
          position: "relative",
        }} >
          
          <Box sx={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            gap: 2,
            position: "absolute",
            left: 20,
            bottom: -30,
          }} >
            <Avatar sx={{
              width: 94,
              height: 94,
              color: "white",
              background: deepPurple[500],
            }} />
            
            <Typography sx={{fontWeight:"bold"}} >
              {auth ? auth.name : "Guest"}
            </Typography>
          </Box>
          
        </Box>
        
        <List onClick={()=> setShowDrawer(false)} >
          
          <ListItem >
            <ListItemButton onClick={() => navigate("/")} >
              <ListItemIcon >
                <HomeIcon />
              </ListItemIcon>
              
              <ListItemText>Home</ListItemText>
            </ListItemButton>
          </ListItem>
          
          <Divider />
          
          {auth && (
            <>
              <ListItem >
                <ListItemButton onClick={() => navigate(`/profile/${auth.id}`)} >
                  <ListItemIcon >
                    <ProfileIcon />
                  </ListItemIcon>
                  
                  <ListItemText>Profile</ListItemText>
                </ListItemButton>
              </ListItem>
              
              <ListItem >
                <ListItemButton onClick={() => {
                  localStorage.removeItem("token");
                  setAuth(null);
                  navigate("/");
                  
                  setGlobalMsg("Logged out successfully");
                }} >
                  <ListItemIcon >
                    <LogoutIcon color="error" />
                  </ListItemIcon>
                  
                  <ListItemText>Logout</ListItemText>
                </ListItemButton>
              </ListItem>
            </>
          )}
          
          {!auth && (
            <>
              <ListItem >
                <ListItemButton onClick={() => navigate("/register")} >
                  <ListItemIcon >
                    <RegisterIcon />
                  </ListItemIcon>
                  
                  <ListItemText>Register</ListItemText>
                </ListItemButton>
              </ListItem>
              
              <ListItem >
                <ListItemButton onClick={() => navigate("/login")} >
                  <ListItemIcon >
                    <LoginIcon />
                  </ListItemIcon>
                  
                  <ListItemText>Login</ListItemText>
                </ListItemButton>
              </ListItem>
            </>
          )}
          
        </List>
        
      </Drawer>
    </div>
  );
}
