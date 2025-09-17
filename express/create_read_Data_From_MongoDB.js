const express = require('express');
const connectDB = require('./db/db_connection')
const Employee = require('./models/employeeModel')

const app = express();

connectDB();

const addEmployee = async () =>{
    await Employee.create({
        name:"Sakshi Pawar",
        email:"pawarsakshi123@gmail.com",
        position:"Software Developer",
        department:"IT"
    })
}

addEmployee();

const getEmployee = async () =>{
    const employees = await Employee.find();
    console.log(employees);

}

getEmployee();
app.listen(2000,()=>{
    console.log("Server is running on port no 2000")
})
