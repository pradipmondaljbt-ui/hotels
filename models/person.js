const mongoose=require('mongoose')

const personSchema=mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        required:true,
        unique:true,
        
    },
    work:{
        type:String,
        enum:['chef','owner'],
    }
})

const person=mongoose.model("person",personSchema)
module.exports=person;
