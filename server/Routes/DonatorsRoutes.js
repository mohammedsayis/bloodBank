const express = require('express')
const router = express.Router();
const Donators = require('../Models/Donators')

router.post('/addDonators', async (req, res) => {
    try {
        
        const { name , age , email , phone , gender , bloodGroup , district , lastDonatedDate } = req.body;
        
        //check already exist or not
        const existingDonator = await Donators.findOne({email})
        if(existingDonator){
            res.status(400).json({
            message:"Donator Already existed"
        })
        }else{
            const donators = await Donators.create(req.body)  //push Donators data into database 
           console.log(req.body);
           console.log(donators);
           
           res.status(200).json({
            message: "New donator added successfully completed.",
            data : req.body
        });
        }
       
        
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }

})


router.get('/getAllDonators' , async(req,res) =>{
    try{
        const donators = await Donators.find();  // get all donators here.
        res.status(200).json({
             success: true,
            count: donators.length,
            data: donators
            
        })
        
    }catch(error){
        res.status(500).json({
            message: error.message
        })
    }
})

router.delete('/deleteDonators/:id', async(req,res) =>{
    try{
        const {id} = req.params;
        console.log("backent id is : "+id);
        
        await Donators.findByIdAndDelete(id);

        res.status(200).json({
            success : true,
            message : "Donator Removed successfully..."
        })
    }catch(error){
        res.status(500).json({
            success : false ,
            message : error.message 

        })
    }
})

module.exports = router;