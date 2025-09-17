const mongoose =require('mongoose');

const employeeModel = new mongoose.Schema({
    name: String,
    email: String,
    postion: String,
    department: String
});

module.exports = mongoose.model('Employee',employeeModel)