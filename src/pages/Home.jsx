import { useState, useEffect } from "react";
import Form from "../components/Form";

import { useApp } from "../ThemedApp";

import { Alert, Box } from "@mui/material";
import Item from "../components/Item";

export default function Home() {
  const { showForm, setGlobalMsg } = useApp();

  // const [data, setData] = useState([
  //   { id: 3, content: 'Yay, interesting.', name: 'Chris' },
  //   { id: 2, content: 'React is fun.', name: 'Bob' },
  //   { id: 1, content: 'Hello, World!', name: 'Alice' },

  // ]);

  // const [showForm, setShowForm] = useState(false);

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const api = import.meta.env.VITE_API;

    // Method 1
    // fetch(`{api}/content/posts`)
    //   .then(async res => { setData(await res.json()) });

    // Method 2
    async function fetchPosts() {
      const res = await fetch(`${api}/content/posts`);
      // const json = await res.json();

      // console.log("posts data: ", json);
      // setData(json);
      
      try {
        if (res.ok) {
          const json = await res.json();
          setData(json);
          setLoading(false);
        } else {
          setError(true);
        }
      } catch (error) {
        setError(true);
      }
    }

    fetchPosts();
  }, []);

  const remove = (id) => {
    setData(data.filter((item) => item.id !== id));
    setGlobalMsg("An item has been removed");
  };

  const add = (content, name) => {
    // const id = data[data.length -1].id + 1;
    const id = data[0].id + 1;
    setData([...data, { id, content, name }]);
    setGlobalMsg("An item has been added");
  };
  
  if(error){
    return (
      <Box>
        <Alert severity="warning">Cannot fetch data</Alert>
      </Box>
    )
  }
  
  if(loading){
    return (
      <Box sx={{textAlign: "center"}}>
        Loading ...
      </Box>
    )
  }

  return (
    <Box>
      {showForm && <Form add={add} />}

      {data.map((item) => (
        <Item key={item.id} item={item} remove={remove} />
      ))}
    </Box>
  );
}
