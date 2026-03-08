const mongoose = require('mongoose');

const VolunteerSchema = new mongoose.Schema({
    name : {
        type: String,
        require: true
    },
    age : {
        type: Number,
        require: true
    },
    email : {
        type: String,
        require: true
    },
    phone : {
        type: String,
        require: true
    },
    gender : {
        type: String,
        require: true
    },
    district : {
        type: String,
        require: true
    },
    image : {
        type: String,
        require: true
    }
})

module.exports = mongoose.model('Volunteers',VolunteerSchema)