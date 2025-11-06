import React from 'react';
import List from './components/List';
import Item from './components/Item';
import { useState } from 'react';
import Form from './components/Form';
import { useContext } from 'react';
import { useApp } from '../src/ThemedApp';
import Header from './components/Header';
import { Box, Container } from '@mui/material';

export default function App() {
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
    <Box sx={{bgcolor: "banner"}} >
      
      <Header />
      
      <Container maxWidth="sm" sx={{mt:4}} >
        
        {showForm && <Form add={add} />}
        
        {data.map(item => <Item key={item.id} item={item} remove={remove} />)}
        
      </Container>
      
    </Box>
    
    // <div style={{
    //   minHeight:1500,
    //   background: mode=== "dark" ? "black" : "white",
    //   color: mode=== "dark" ? "white" : "black",
    // }}>
     
      
    //   <div style={{maxWidth: 600, margin: "0 auto"}}>
    //     <h1 style={{
    //       display: "flex",
    //       justifyContent: "space-between",
    //       alignItems: "center",
    //       margin: "0 0 20px 0",
    //     }}>
    //       Yaycha
          
    //       <button onClick={() => setShowForm(!showForm)}
            
    //         style={{
    //           width: 32,
    //           height: 32,
    //           borderRadius: 50,
    //           border: "0 none",
    //           background: showForm ? '#dc3545':"#0d6efd",
    //           color: "white",
    //         }}>
    //           {showForm ? 'x' : '+'}
    //         </button>
            
    //       <button onClick={() => setMode(mode === 'dark' ? 'light' : 'dark')}
    //         style={{
    //           marginLeft: 8,
    //           padding: "0 20px",
    //           height: 32,
    //           borderRadius: 32,
    //           border: "0 none",
    //           background: mode === "dark" ? "#333" : "#ddd",
    //           color: mode === "dark" ? "white" : "black",
    //       }}>{mode === 'dark' ? 'Light' : 'Dark'}</button>
    //     </h1>
        
        
        
    //     {/* Conditional rendering for the form*/}
    //     {showForm && <Form add={add} />}
        
    //     <List>
    //       {data.map(item => <Item key={item.id} item={item} remove={remove} />)}
    //     </List>
    //   </div>
    // </div>
  );
}
