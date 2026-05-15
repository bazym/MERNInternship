import React from 'react'
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';

const Add = () => {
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
          
        />
        <TextField
          required
          id="outlined-required"
          label="Product Name"
          
        />
        <TextField
          required
          id="outlined-required"
          label="Rating"
          
        />
       </div>
       <Stack direction="row" spacing={2}>
      <Button color="secondary">Secondary</Button>
      <Button variant="contained" color="success">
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
