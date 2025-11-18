import { useState, useEffect } from "react";
import Form from "../components/Form";

import { queryClient, useApp } from "../ThemedApp";
import { useMutation, useQuery } from "@tanstack/react-query";

import { Alert, Box, Button, Typography } from "@mui/material";
import Item from "../components/Item";
import {
  deletePost,
  fetchFollowingPosts,
  fetchPosts,
  postPost,
} from "../libs/fetcher";

// const api = import.meta.env.VITE_API;

export default function Home() {
  const [showLatest, setShowLatest] = useState(true);

  const { showForm, setGlobalMsg, auth } = useApp();

  // const [data, setData] = useState([
  //   { id: 3, content: 'Yay, interesting.', name: 'Chris' },
  //   { id: 2, content: 'React is fun.', name: 'Bob' },
  //   { id: 1, content: 'Hello, World!', name: 'Alice' },

  // ]);

  // const [showForm, setShowForm] = useState(false);

  // const [data, setData] = useState([]);
  // const [loading, setLoading] = useState(true);
  // const [error, setError] = useState(false);

  // Using Fetch+useEffect method

  // useEffect(() => {
  //   const api = import.meta.env.VITE_API;

  //   // Method 1
  //   // fetch(`{api}/content/posts`)
  //   //   .then(async res => { setData(await res.json()) });

  //   // Method 2
  //   async function fetchPosts() {
  //     const res = await fetch(`${api}/content/posts`);
  //     // const json = await res.json();

  //     // console.log("posts data: ", json);
  //     // setData(json);

  //     try {
  //       if (res.ok) {
  //         const json = await res.json();
  //         setData(json);
  //         setLoading(false);
  //       } else {
  //         setError(true);
  //       }
  //     } catch (error) {
  //       setError(true);
  //     }
  //   }

  //   fetchPosts();
  // }, []);

  // Using React Query
  const { isLoading, isError, error, data } = useQuery({
    queryKey: ["posts", showLatest],
    queryFn: async () => {
      // const res = await fetch(`${api}/content/posts`);
      // return res.json();

      // console.log("latest status :", showLatest);
      if (showLatest) return fetchPosts();
      else return fetchFollowingPosts();
    },
  });

  // const remove = (id) => {
  //   // setData(data.filter((item) => item.id !== id));
  //   setGlobalMsg("An item has been removed");
  // };

  // useMutation Method
  const remove = useMutation({
    mutationFn: async (id) => deletePost(id),
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: ["posts"] });

      const prevPosts = queryClient.getQueryData(["posts", showLatest]);

      queryClient.setQueryData(["posts", showLatest], (old) => {
        if (!old) return old;
        return old.filter((item) => item.id !== id);
      });

      return { prevPosts };
    },
    onError: async (error) => {
      setGlobalMsg(error.message ?? "Error deleting post");
    },

    onSettled: async () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },

    onSuccess: async () => {
      setGlobalMsg("A post has been deleted successfully");
    },
  });

  // const add = (content, name) => {
  //   // const id = data[data.length -1].id + 1;
  //   const id = data[0].id + 1;
  //   setData([...data, { id, content, name }]);
  //   setGlobalMsg("An item has been added");
  // };

  const add = useMutation({
    mutationFn: async (content) => postPost(content),
    onSuccess: async (post) => {
      await queryClient.cancelQueries({ queryKey: ["posts"] });

      await queryClient.setQueryData(["posts", showLatest], (old) => [
        post,
        ...old,
      ]);

      setGlobalMsg("A post has been added successfully");
    },
  });

  if (isError) {
    return (
      <Box>
        <Alert severity="warning">{error.message}</Alert>
      </Box>
    );
  }

  if (isLoading) {
    return <Box sx={{ textAlign: "center" }}>Loading ...</Box>;
  }

  return (
    <Box>
      {showForm && auth && <Form add={add} />}

      {auth && (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            mb: 1,
          }}
        >
          <Button disabled={showLatest} onClick={() => setShowLatest(true)}>
            Latest
          </Button>

          <Typography sx={{ color: "text.fade", fontSize: 15 }}>|</Typography>

          <Button disabled={!showLatest} onClick={() => setShowLatest(false)}>
            Following
          </Button>
        </Box>
      )}

      {data.map((item) => (
        <Item key={item.id} item={item} remove={remove.mutate} />
      ))}
    </Box>
  );
}
