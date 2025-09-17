const mongoose = require('mongoose');  

const connectDB = async () =>{
try{
    await mongoose.connect('mongodb+srv://pawarsakshi141p_db_user:CcGpKbQMjauEauG5@cluster0.cijzr1w.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0');
    console.log("MongoDB Connected Successfully")
}
catch(err){
    console.log("Mongo DB connection Error:",err);
}
}

module.exports = connectDB;