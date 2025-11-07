import { Avatar, Box, List, ListItem, ListItemAvatar, ListItemText, Typography } from '@mui/material';
import React from 'react';

export default function UserList({title}) {
  return (
    <Box>
      
      <Typography variant='h4' >{title}</Typography>
      
      <List >
        <ListItem >
          <ListItemAvatar >
            <Avatar />
          </ListItemAvatar>
          
          <ListItemText primary='Alice @alice' secondary="Alice's profile bio" />
        </ListItem>
      </List>
      
    </Box>
  );
}
