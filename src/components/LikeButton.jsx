import { Button, ButtonGroup, IconButton } from "@mui/material";

import { Favorite as LikedIcon,
  FavoriteBorder as LikeIcon} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { queryClient, useApp } from "../ThemedApp";

import { useMutation } from "@tanstack/react-query";

import { deleteCommentLike, deletePostLike, postCommentLike, postPostLike } from "../libs/fetcher";

export default function LikeButton ({item, comment}) {
  const navigate = useNavigate();
  const { auth } = useApp();
  
  function isLiked () {
    if (!auth) return false;
    
    if (!item.likes) return false;
    
    return item.likes.find(like => like.userId == auth.id);
  }
  
  const likePost = useMutation({
    mutationFn: id => postPostLike(id),
    onSuccess: () => {
      queryClient.refetchQueries("posts");
      queryClient.refetchQueries("comments");
      // console.log("like post :", item.id);
    }
  });
  
  const likeComment = useMutation({
    mutationFn: id => postCommentLike(id),
    onSuccess: () => {
      queryClient.refetchQueries("comments");
    }
  });
  
  const unlikePost = useMutation({
    mutationFn: id => deletePostLike(id),
    onSuccess: () => {
      queryClient.refetchQueries("posts");
      queryClient.refetchQueries("comments");
      // console.log("unlike post :", item.id);
    }
  });
  
  const unlikeComment = useMutation({
    mutationFn: id => deleteCommentLike(id),
    onSuccess: () => {
      queryClient.refetchQueries("comments");
    }
  });

  return (
    <ButtonGroup >
      {isLiked() ? (
        <IconButton size="small"
          onClick={e => { comment ? unlikeComment.mutate(item.id): unlikePost.mutate(item.id);
          // console.log("is Liked");
          e.stopPropagation();
}}
        >
          <LikedIcon fontSize="small" color="error" />
        </IconButton>
      ) : (
        <IconButton size="small"
          onClick={e => { comment ? likeComment.mutate(item.id): likePost.mutate(item.id); 
          // console.log("unLiked");
          e.stopPropagation();
}}
        >
          <LikeIcon fontSize="small" color="error" />
        </IconButton>
      )}
      
      {/* like count*/}
      <Button onClick={e=>{
        if(comment){
          
          navigate(`/likes/${item.id}/comment`);
        }else{
          navigate(`/likes/${item.id}/post`);
        }
        
        e.stopPropagation();
      }}
      
      sx={{color:"text.fade"}} variant="text" size="small"
      >
        {item.likes ? item.likes.length : 0}
      </Button>
    </ButtonGroup>
  )
}