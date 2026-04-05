// mongodb server and node js server connected

const mongoose=require('mongoose')

//  define the mongodb connection url

const mongoUrl = 'mongodb://localhost:27017/hotels'; // Port number 27017 dite hoy

// set up mongodb connection  

mongoose.connect(mongoUrl,{
    //  useNewUrlParser:true,
    //  useUnifiedTopology:true,
})

// get the default connection

const db=mongoose.connection;

db.on('connected',()=>{
    console.log("MOngodb server connectedd")
})

db.on('disconnected',()=>{
    console.log("MOngodb server disconnectedd")
})

db.on('error',()=>{
    console.log("MOngodb server error")
})

module.exports=db;