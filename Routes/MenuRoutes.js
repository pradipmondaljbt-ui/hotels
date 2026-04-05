const express=require('express')
const router=express.Router()

const MenuItem=require('../models/MenuItem')

router.get('/',async(req,res)=>{
    try{
        const response=await MenuItem.find()
        console.log(response)
        res.status(200).json(response)
    }
    catch(err){
        console.log(response)
        res.status(500).json({response:"internal server error"})
    }
    
})

router.post('/',async(req,res)=>{
    try{
    const data=req.body;
    const newMenuitem=new MenuItem(data);
    const response1=await newMenuitem.save()
    console.log("data saved successfully")
    res.status(200).json({response1:"saved menu"})
    }catch(err){
        console.log("menu not saved")
        res.status(500).json({error:"internal something wrong"})
    }

})

// mneu

module.exports=router