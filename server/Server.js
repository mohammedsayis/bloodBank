const express = require('express');
const cors = require('cors')
const donatorsRouter = require('./Routes/DonatorsRoutes')
require('dotenv').config();
const donators = require('./Models/Donators');
const connectDB = require('./config/db')

const app = express();
app.use(cors());
app.use('/api/donators' , donatorsRouter)
app.use(express.json());

// Connect mongooDB
connectDB()


app.listen(process.env.PORT,()=>{
    console.log(`Server running on port number : ${process.env.PORT}`);  
})