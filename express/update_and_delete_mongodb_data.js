const express = require('express');
const connectDB = require('./db/db_connection')
const Employee = require('./models/employeeModel')

const app = express();
connectDB();

const getEmployee = async() =>{
    const employees = await Employee.find();
    console.log("Employees Data: ", employees);
}

const updateEmployee = async (id , updateData) =>{
    const result = await Employee.updateOne({_id: id},{$set: updateData});
    console.log(
        result.nModified === 0 ? `NO updates for employee ${id}` : 
        'Updated Employee Data:' ,result
    )
}

const deleteEmployee = async (id) =>{
    await Employee.findByIdAndDelete(id);
    console.log(`Employee ${id} deleted`)

}

const main = async () =>{
    await getEmployee();

    const employeeID = '68c3c62584393ccd412dc6fe';
    const updateData = {
        position : 'Senior SE',
        department : 'Frontend Developer'
    };

    await updateEmployee(employeeID, updateData);
    await getEmployee();

    await deleteEmployee(employeeID);
    await getEmployee();

}

main();

app.listen(2000);