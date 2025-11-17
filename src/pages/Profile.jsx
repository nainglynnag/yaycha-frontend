import { Alert, Avatar, Box, ListItemSecondaryAction, Typography } from '@mui/material';
import React from 'react';
import Item from '../components/Item';
import { pink } from '@mui/material/colors';
import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { fetchUser } from '../libs/fetcher';
import FollowButton from '../components/FollowButton';

export default function Profile() {
  const {id} = useParams();
  
  const { isLoading, isError, error, data } = useQuery({
    queryKey: ["users", id],
    queryFn: async () => fetchUser(id)
  });
  
  if(isError){
    return (
      <Box>
        <Alert severity="warning">{error.message}</Alert>
      </Box>
    )
  }
  
  if(isLoading){
    return (
      <Box sx={{textAlign:"center"}}>Loading ...</Box>
    )
  }
  
  return (
    <Box>
      
      <Box sx={{ bgcolor: "banner", height: 150, borderRadius: 4 }}>
      </Box>
      
      <Box sx={{
        mb: 4,
        marginTop: "-60px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: 1,
      }}>
        
        <Avatar sx={{ width: 100, height: 100, bgcolor: pink[500] }} />
        
        <Box sx={{ textAlign: "center" }}>
          <Typography>{data.name}</Typography>
          
          <Typography sx={{fontSize: "0.8em", color: "text.fade", mb: 1}}>{data.bio}</Typography>
          
          <FollowButton user={data} />
          
        </Box>
        

      </Box>
      
      {/* <Item key={1} remove={() => {}} item={{
        id:1,
        content:"A post content from Alice",
        name:"Alice",
      }} />*/}
      
    </Box>
  );
}
