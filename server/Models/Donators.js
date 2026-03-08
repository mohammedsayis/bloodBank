const mongoose = require('mongoose')

const DonatorsSchema = new mongoose.Schema({
    name: String,
    age: Number,
    email : String,
    phone : String,
    gender : String,
    bloodGroup : String,
    district : String,
    lastDonatedDate : {
        type : Date,
        require : true
    }
});

module.exports = mongoose.model('Donators',DonatorsSchema)