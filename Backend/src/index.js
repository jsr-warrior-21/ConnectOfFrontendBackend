const express = require('express');
require('dotenv').config();
const app = express();
const PORT = process.env.PORT;
const data = require('./data.json');
app.get('/',(req,res)=>{
    res.send('Server is ready.')
});

// yaha maine /api likha kyuki yah ek stander approach hai

app.get('/api/pets',(req,res)=>{
    res.send(data);
})

app.listen(PORT,()=>{
    console.log('Server Started on the PORT : ',PORT);
})