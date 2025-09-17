const express = require('express');

const app = express();

app.set('view engine','ejs');

app.get('/welcome',(req,res)=>{
    const empInfo = {
        name  : "Sakshi",
        id : "123"
    }
    res.render('welcome',{empInfo})
})

app.listen(3000,()=>{
    console.log("Server is Running on port No 3000")
})