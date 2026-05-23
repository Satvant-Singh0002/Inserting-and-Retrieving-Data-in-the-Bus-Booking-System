const express = require('express');
const app = express();
const DB = require('./utils/db-connection');
const busRoute = require('./Routes/busRoute');
app.use(express.json());
app.get('/',(req,res)=>{
     res.send("Welcome to the Bus Management System API");
});
app.use('/ticket-booking',busRoute);
const port = 5000;
app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
})