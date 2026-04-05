

// console.log("jdlsffdjf")

// function callback(){
//     console.log("adding")
// }

// const add=function(a,b,callback){
//     console.log( a+b);
//     callback()
// }

// add(4,5,callback)



// var fs=require('fs')
// var os=require('os')

// var user=os.userInfo()

// console.log(user);

// fs.appendFile('Greeting.txt',"Hi"+user.username,()=>{
//     console.log("FILE added")
// })

// creat a server

const express=require("express")
const app=express()
const db=require('./db')



const bodyparser=require('body-parser')
const person = require("./models/person")
const MenuItem=require('./models/MenuItem')
app.use(bodyparser.json())    // ata save thakbe req.body ta

app.get("/",(req,res)=>{
    res.send("welcome to the resturant")
})
const personRoutes=require('./Routes/personRoutes')
app.use('/person',personRoutes)

app.get("/chicken",(req,res)=>{
    res.send("your chicken is ready")
})


const MenuRoutes=require('./Routes/MenuRoutes')
app.use('/menu',MenuRoutes)

app.get("/idli",(req,res)=>{
    const coustomized_idli={
        name:"revnt",
        is_shamber:true,
    }
    res.send(coustomized_idli)
})








app.listen(3000,()=>{
    console.log(`server is start`)
});




