const express=require('express')
const router=express.Router()

const person=require('../models/person')

router.get('/',async (req,res)=>{
    try{
    const data=await person.find()
    console.log("data fetch successfully")
    res.status(200).json(data)
    }catch(err){
        console.log("data not fetch")
        res.status(500).json({error:"internal server error"})
    }
    

})

router.post('/', async (req,res)=>{
    try{
        const data =req.body;
        const newperson=new person(data)
        const response=await newperson.save()
        console.log("data saved")
        res.status(200).json({response:"saved successfully"})
    }catch(err){
        console.log(err)
        res.status(500).json({err:"internal server error"})
    }
}
)

router.get('/:worktype',async(req,res)=>{
    try{
    const worktype=req.params.worktype;
    if(worktype=='chef'||worktype=='owner'){
        const response=await person.find({work:worktype})
        res.status(200).json(response)
    }
    else{
        res.status(400).json({err:"invalid work type"})
    }
}catch(err){
    res.status(500).json({err:"invalid server error"})
}

})

// update

router.put('/:id',async(req,res)=>{
    try{
        const personId=req.params.id
        const updateperson=req.body
        const response= await person.findByIdAndUpdate(personId,updateperson,{
            new:true,
            runValidators:true,
        })
        if(!response){
            res.status(404).json({err:"person not found"})
        }
        console.log("Data updated successfully");
        res.status(200).json(response);
    }
    catch(err){
        res.status(500).json({err:"invalid server error"})

    }
})

// Delete

router.delete('/:id',async(req,res)=>{
    try{
    const deleteId=req.params.id
    const removeData=await person.findByIdAndDelete(deleteId)
    if(!removeData){
            res.status(404).json({err:"person not found"})
        }
    console.log("data removed successfully")
    res.status(200).json("Data delete successfully")
    }
    catch(err){
        res.status(500).json({err:"invalid server error"})
    }
})



module.exports=router
