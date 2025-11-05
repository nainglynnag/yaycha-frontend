import React, { useRef } from 'react';
import { useContext } from 'react';
import { useApp } from '../ThemedApp';
import { Box, Button, TextField } from '@mui/material';

export default function Form({add}) {
  // const { mode } = useApp();
  
  const contentRef = useRef();
  // const nameRef = useRef();

  return (
    <form onSubmit={(e)=>{
      e.preventDefault();
      const content = contentRef.current.value;
      // const name = nameRef.current.value;
      // console.log(`Content: ${content}, Name: ${name}`);
      
      add(content, "Alice");
      // add(content, nam▬e);
      e.currentTarget.reset();
    }} 
    
    >
      
      <Box sx={{mb:4, textAlign: "right"}}>
        <TextField inputRef={contentRef} type="text" placeholder='Content' fullWidth multiline sx={{mb:1}}/>
        
        
        
        <Button type="submit" variant='contained' >Post</Button>
      </Box>
      
    </form>
  );
}
