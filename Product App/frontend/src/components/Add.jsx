import React, { useState } from 'react'
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import axios from 'axios'
import {useNavigate} from 'react-router-dom';
const Add = () => {
  //TO MANAGE THE MULTIPLE FIELD DATA
  const[form,setform]=useState({
    productID:"",
    productName:"",
    rating:0
  });
  let navigate=useNavigate();
    let updateValue=(e)=>{
    setform({...form,[e.target.name]:e.target.value})
  }
    let submitInfo=()=>{
    axios.post('http://localhost:3000/newproduct',form)
    .then((res)=>{
      alert("product added")
      navigate('/')
    })
    .catch((err)=>{
      console.log(err)
    })
  }
  return (
    <Box
      component="form"
      sx={{ '& .MuiTextField-root': { m: 1, width: '25ch' } }}
      noValidate
      autoComplete="off"
    >
      <div>
        <TextField
          required
          id="outlined-required"
          label="Product ID"
          name="productID"
          value={form.productID}
          onChange={updateValue}
        />
        <TextField
          required
          id="outlined-required"
          label="Product Name"
          name="productNAME"
          value={form.productNAME}
          onChange={updateValue}
        />
        <TextField
          required
          id="outlined-required"
          label="Rating"
          name="rating"
          value={form.rating}
          onChange={updateValue}
        />
       </div>
       <Stack direction="row" spacing={2}>
      <Button color="secondary">Secondary</Button>
      <Button variant="contained" color="success" onClick={submitInfo}>
        Submit
      </Button>
      <Button variant="outlined" color="error">
        Error
      </Button>
    </Stack>
  
        </Box> 
      
  )
}

export default Add
