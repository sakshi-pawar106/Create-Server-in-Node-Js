const express = require('express');
const connectDB = require('./db/db_connection');
const Employee = require('./models/employeeModel');

const app = express();
connectDB();

app.use(express.json());

app.put('/employees/:id', async (req, res) => {
    try{
     const employeeId = req.params.id;
     const { name, email, position, department } = req.body;
     const updateEmployee = await Employee.findByIdAndUpdate(
        employeeId,
        { name, email, position, department },
        { new : true }
     );
     if (!updateEmployee){
        return res.status(404).json({msg: "Employee Not Found"})
     }
     res.json(updateEmployee);
    }
    catch (error) {
      console.log("Eroor updating Data: ",error);
      res.status(500).send("Server Error");
    }
})

app.listen(4000,() => {
    console.log("Server is running on port no 4000");
})
