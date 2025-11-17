import { Alert, Avatar, Box, List, ListItem, ListItemAvatar, ListItemButton, ListItemSecondaryAction, ListItemText, TextField } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { fetchSearch } from "../libs/fetcher";
import { useDebounce } from "@uidotdev/usehooks";
import { useNavigate } from "react-router-dom";
import FollowButton from "../components/FollowButton";


export default function Search () {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  
  // Not to work immediately whenever query is changed
  const debouncedQuery = useDebounce(query, 500);
  
  const { isLoading, isError, error, data } = useQuery({
    queryKey: ["search", debouncedQuery],
    queryFn: () => {
      return fetchSearch(debouncedQuery);
    }
  });
  
  if(isError){
    return (
      <Box>
        <Alert severity="warning">{error.message}</Alert>
      </Box>
    )
  }
  
  return (
    <Box>
      <TextField fullWidth={true} variant="outlined" placeholder="Search user" onKeyUp={e=>{
        setQuery(e.target.value);
      }} />
      
      {isLoading ? (
        <Box sx={{textAlign:"center", mt:4}} >
          Loading...
        </Box>
      ) : (
        <List>
          {data.map(user=>{
            return (
              <ListItem key={user.id} >
                
                <ListItemButton>
                  
                  <ListItemAvatar onClick={()=>{
                    navigate(`/profile/${user.id}`)
                  }}>
                    
                    <Avatar />
                    
                  </ListItemAvatar>
                  
                  <ListItemText primary={user.name} secondary={user.bio} />
                  
                  <ListItemSecondaryAction>
                    <FollowButton user={user} />
                  </ListItemSecondaryAction>
                  
                </ListItemButton>
              </ListItem>
            )
          })}
        </List>
      )}
    </Box>
  )
}