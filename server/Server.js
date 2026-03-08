const express = require('express');
const cors = require('cors')
const donatorsRouter = require('./Routes/DonatorsRoutes')
const volunteerRouter = require('./Routes/VonunteerRoutes')
require('dotenv').config();
const donators = require('./Models/Donators');
const connectDB = require('./config/db')
const adminLoginRouter = require('./Routes/AdminLoginRotes')
const contactRoute = require('./Routes/ContactVolunteer');


const app = express();
app.use(express.json());
app.use(cors());
app.use('/api' , donatorsRouter)
app.use('/api',volunteerRouter)
app.use('/api',adminLoginRouter)
app.use('/api',contactRoute)
app.use("/uploads", express.static("uploads"));


// Connect mongooDB
connectDB()


app.listen(process.env.PORT,()=>{
    console.log(`Server running on port number : ${process.env.PORT}`);  
})

