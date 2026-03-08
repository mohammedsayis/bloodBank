const express = require('express');
const router = express.Router();
const Volunteer = require('../Models/Volunteer')

router.post('/addVolunteer', async(req,res)=>{ 
    try{
        const {name , age , email , phone , gender , district  } = req.body;
        console.log(req.body);

        // check already exist or not 
        const existingVolunteer = await Volunteer.findOne({email});
        if(existingVolunteer){
            return res.status(400).json({
                message:"This volunteer already exist"
            })
        }
        const volunteer = await Volunteer.create(req.body) // push volunteers data into database
        res.status(200).json({
            message: "New volunteer Added successfully completed ",
            data: req.body
        })
    }catch(error){
        res.status(500).json({
            message : error.message
        })
    }
})

router.get('/getAllVolunteers', async(req,res)=>{
    try{
        const volunteers = await Volunteer.find();   // get all volunteers
        res.status(200).json({
            success: true,
            count: volunteers.length,
            data: volunteers
        })
    }catch(error){
        res.status(500).json({
            message: error.message
        })
    }
})

router.delete('/deleteVolunteer/:id',async(req,res)=>{
    try{
        const {id} = req.params;
        console.log("id is 2: "+id);

        await Volunteer.findByIdAndDelete(id)
        res.status(200).json({
            success: true,
            message : "Volunteer deleted Successffully"
        })
    }catch(error){
        res.status(500).json({
            success : false ,
            message : error.message 

        })
        
    }
})

module.exports = router;