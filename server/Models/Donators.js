const mongoose = require('mongoose')

const DonatorsSchema = new mongoose.Schema({
    name: String,
    age: Number,
    email : String,
    phone : String,
    gender : String,
    district : String,
    lastDonatedDate : Date
});

module.exports = mongoose.model('Donators',DonatorsSchema)