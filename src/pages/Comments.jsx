import { Box, Button, TextField } from '@mui/material';
import React from 'react';
import Item from '../components/Item';

export default function Comments() {
  return (
    <Box>
      
      <Item primary key={1} item={{
        id:1,
        content:"Initial post content from Alice",
        name:"Alice",
      }}
      remove={() => {}} />
      
      <Item key={2} item={{
        id:2,
        content:"A comment from Bob",
        name:"Bob",
      }}
      remove={() => {}} />
      
      <Item key={3} item={{
        id:3,
        content:"A comment reply from Alice",
        name:"Alice",
      }}
      remove={() => {}} />
      
      <form >
        <Box >
          
          <TextField multiline placeholder='Your Comment' />
          <Button type='submit' variant='contained' >Reply</Button>
        </Box>
      </form>
      
    </Box>      
    
  );
}
