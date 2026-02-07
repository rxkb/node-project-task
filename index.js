//import express
const express = require('express')

const taskRoute = require('./src/routes/task')

//create an express app
const app = express()

//Midlleware to accept data from a request
app.use(express.urlencoded({extended:false}))
app.use('/test',taskRoute)

//status server
app.get('/',(req,res)=>{
    
    res.json(
    {
        status:'OK',
        now: new Date()
    }
    )
})

//Run app on a specific port 
app.listen(3000,()=>{

    console.log('Ready to use')

})


































