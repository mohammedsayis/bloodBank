const express = require('express')
const router = express.Router();
const Donators = require('../Models/Donators')

router.post('/addDonators', async(req , res) =>{
    const donators = await Donators.create(req.body)
    res.json(donators)
})


module.exports = router;