import { Alert, Box, Button, TextField } from '@mui/material';
import React from 'react';
import Item from '../components/Item';
import { useNavigate, useParams } from 'react-router-dom';
import { queryClient, useApp } from '../ThemedApp';
import { useMutation, useQuery } from '@tanstack/react-query';

const api = import.meta.env.VITE_API;

export default function Comments() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const { setGlobalMsg } = useApp();
  
  const { isLoading, isError, error, data } = useQuery({
    queryKey: ["comments"],
    queryFn: async () => {
      const res = await fetch(`${api}/content/posts/${id}`);
      return res.json();
    }
  });
  
  const removePost = useMutation({
    mutationFn: async () => {
      await fetch(`${api}/content/posts/${id}`, {
        method: 'DELETE'
      });
      
      navigate("/");
      setGlobalMsg("A post has been deleted");
    }
  });
  
  const removeComment = useMutation({
    mutationFn: async id=>{
      await fetch (`${api}/content/comments/${id}`, {
        method: 'DELETE'
      });
    },
    onMutate: async id=>{
      await queryClient.cancelQueries({queryKey: ["comments"]});
      queryClient.setQueryData(["comments"], old => {
        old.comments = old.comments.filter(comment => comment.id !== id);
        
        return { ...old };
      });
      
      setGlobalMsg("A comment has been deleted");
    }
  })
  
  if(isError){
    return (
      <Box>
        <Alert severity='warning'>{error.message}</Alert>
      </Box>
    )
  }
  
  if(isLoading){
    return (
      <Box sx={{textAlign:"center"}}>
        Loading ...
      </Box>
    )
  }
  
  return (
    <Box>
      
      <Item primary item={data}
      remove={removePost.mutate} />
      
      {data.comments.map(comment => {
        return (
          <Item comment key={comment.id} item={comment} remove={removeComment.mutate} />
        );
      })}
      
      <form >
        <Box sx={{
          display: "flex",
          flexDirection: "column",
          gap: 1,
          mt: 3,
        }} >
          
          <TextField multiline placeholder='Your Comment' />
          <Button type='submit' variant='contained' >Reply</Button>
        </Box>
      </form>
      
    </Box>      
    
  );
}
