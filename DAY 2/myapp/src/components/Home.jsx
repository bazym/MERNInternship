import React, { useEffect, useState } from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import axios from 'axios';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
const Home = () => {
  const[products,setproducts]=useState([]);
//   {
//     pid: "PR101",
//     pName: "mango",
//     rating: 4
//   },
//   {
//     pid: "PR102",
//     pName: "apple",
//     rating: 3.5
//   },
//   {
//     pid: "PR103",
//     pName: "jackfruit",
//     rating: 2.5
//   }
// ];
useEffect(()=>{
  axios.get('https://dummyjson.com/products')
  .then( (res)=>{setproducts(res.data.products);
}).catch(
    (err)=>{console.log(err);
 });
},
[]);

  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }} aria-label="simple table">
        
        <TableHead>
          <TableRow>
            <TableCell>Product ID</TableCell>
            <TableCell align="right">Name</TableCell>
            <TableCell align="right">Rating</TableCell>
             <TableCell align="right"></TableCell>
            <TableCell align="right"></TableCell>
          
          </TableRow>
        </TableHead>

        <TableBody>
          {products.map((item) => (
            <TableRow
              key={item.id}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell component="th" scope="row">
                {item.id}
              </TableCell>

              <TableCell align="right">
                {item.title}
              </TableCell>

              <TableCell align="right">
                {item.rating}
              </TableCell>
               <TableCell align="right">
                <Button variant="contained" color="success">
        EDIT
      </Button>

              </TableCell>

              <TableCell align="right">
                <Button variant="outlined" color="error">
        DELETE
      </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>

      </Table>
    </TableContainer>
  );
};

export default Home;
