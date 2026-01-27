const mongoose = require('mongoose');

const VolunteerSchema = new mongoose.Schema({
    name : String,
    age : String,
    email : String,
    phone : String,
    gender : String,
    district : String
})

module.exports = mongoose.model('Volunteers',VolunteersSchema)