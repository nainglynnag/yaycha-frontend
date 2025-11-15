import { Alert, Box, Button, TextField } from '@mui/material';

import Item from '../components/Item';
import { useNavigate, useParams } from 'react-router-dom';
import { queryClient, useApp } from '../ThemedApp';
import { useMutation, useQuery } from '@tanstack/react-query';
import { deleteComment, deletePost, postComment } from '../libs/fetcher';
import { useRef } from 'react';

const api = import.meta.env.VITE_API;

export default function Comments() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const { setGlobalMsg, auth } = useApp();
  
  const contentInput = useRef();
  
  const { isLoading, isError, error, data } = useQuery({
    queryKey: ["comments"],
    queryFn: async () => {
      const res = await fetch(`${api}/content/posts/${id}`);
      return res.json();
    }
  });
  
  const removePost = useMutation({
    mutationFn: async (id) => {
      await deletePost(id);
      
      navigate("/");
      setGlobalMsg("A post has been deleted");
    }
  });
  
  const removeComment = useMutation({
    mutationFn: async id => deleteComment(id),
    onMutate: async id => {
      await queryClient.cancelQueries({ queryKey: ["comments"] });
      
      const prevComments = queryClient.getQueryData(["comments"]);
      
      queryClient.setQueryData(["comments"], old => {
        old.comments = old.comments.filter(comment => comment.id !== id);
        
        return { ...old };
      });
      
      return {prevComments};
      
      // setGlobalMsg("A comment has been deleted");
    },
    onError: async error=>{
      setGlobalMsg(error.message ?? "Error deleting comment");
    },
    
    onSettled: async ()=>{
      await queryClient.invalidateQueries({ queryKey: ["comments"] });
    },
    
    onSuccess: async ()=>{
      setGlobalMsg("A comment has been deleted");
    }
  });
  
  const addComment = useMutation({
    mutationFn: content => postComment(content, id),
    onSuccess: async comment => {
      await queryClient.cancelQueries({ queryKey: ["comments"] });
      
      await queryClient.setQueryData(["comments"], old => {
        old.comments = [...old.comments, comment];
        
        return { ...old };
      });
      
      setGlobalMsg("A comment has been added");
    },
  }
  );
  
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
      
      {auth && (
        <form onSubmit={e=>{
          e.preventDefault();
          
          const content = contentInput.current.value;
          
          if (!content) return false;
          
          addComment.mutate(content);
          
          e.currentTarget.reset();
        }} >
          <Box sx={{
            display: "flex",
            flexDirection: "column",
            gap: 1,
            mt: 3,
          }} >
            
            <TextField inputRef={contentInput} multiline placeholder='Your Comment' />
            <Button type='submit' variant='contained' >Reply</Button>
          </Box>
        </form>
      )}
      
    </Box>      
    
  );
}
