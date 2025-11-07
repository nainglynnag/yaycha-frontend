import { Alert, Box, Button, TextField, Typography } from '@mui/material';
import React from 'react';

export default function Register() {
  return (
    <Box>
      
      <Typography variant="h3">Register</Typography>
      
      <Alert severity="warning" sx={{mt:2}}>All fields are required</Alert>
      
      <form >
        
        <Box sx={{ display: "flex", flexDirection: "column", gap: 1, mt: 2, }} >
       
          <TextField placeholder='Name' fullWidth/>
          <TextField placeholder='Username' fullWidth/>
          <TextField placeholder='Biio' fullWidth/>
          <TextField type='password' placeholder='Password' fullWidth/>
          
          <Button type='submit' variant='contained' fullWidth >Register</Button>
          
        </Box>
      </form>
      
    </Box>
  );
}
