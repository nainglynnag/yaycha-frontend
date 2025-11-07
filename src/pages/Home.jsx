
import { useState } from 'react';
import Form from '../components/Form';

import { useApp } from '../ThemedApp';

import { Box } from '@mui/material';
import Item from '../components/Item';

export default function Home() {
  const { showForm,setGlobalMsg } = useApp();
  
  const [data, setData] = useState([
    { id: 3, content: 'Yay, interesting.', name: 'Chris' },
    { id: 2, content: 'React is fun.', name: 'Bob' },
    { id: 1, content: 'Hello, World!', name: 'Alice' },
    
  ]);
  
  // const [showForm, setShowForm] = useState(false);
  
  const remove = (id)=>{
    setData(data.filter(item => item.id !== id));
    setGlobalMsg("An item has been removed");
  }
  
  const add = (content,name)=>{
    // const id = data[data.length -1].id + 1;
    const id = data[0].id + 1;
    setData([...data, { id, content,name }]);
    setGlobalMsg("An item has been added");
  }
  
  return (
    <Box >
      
      {showForm && <Form add={add} />}
      
      {data.map(item => <Item key={item.id} item={item} remove={remove} />)}
      
    </Box>
   
  );
}
