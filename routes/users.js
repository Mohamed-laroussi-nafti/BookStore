const express = require("express")
const router = express.Router()

const User = require("../models/UserSchema")
const bcrypt = require("bcrypt")

const jwt  = require ("jsonwebtoken")
//Api 
router.post("/register",async(req,res)=>{
    const{email,password,name} = req.body
    if(!email || !password|| !name){
        return res.status(400).json({message:"Email and name and password are required"})
    }
    let user = await User.findOne({email})
    if (user){
        return res.status(400).json({ message:"User Already Exists"})
    }
    const hashedPassword =  await bcrypt.hash(password,10)
    const newUser =new User({
        email,
        password:hashedPassword,
        name
    });
    await newUser.save()

     let token = jwt.sign({email,id:newUser._id},process.env.SECRET_KEY,{expiresIn:"1w"})

           res.status(201).json({message:"User registered successfuly", user:newUser,token })

})

router.post("/signin",async(req,res)=>{
    const {password,email} = req.body

    if(!email || !password){
        return res.status(400).json({message:"Email and password are required"})
    }
    let user = await User.findOne({email})

    if (user && await bcrypt.compare(password,user.password)){
     let token = jwt.sign({email,id:User._id},process.env.SECRET_KEY,{expiresIn:"1w"})

                 return res.status(201).json({message:"User signin  successfuly", user,token });
    }
    else {
                return res.status(400).json({message:'Invalid email or password '})

    }
})

router.get("/:id ", async(req,res)=>{
const user = await User.findById(req.params.id).select('-password');
if(!user){
                    return res.status(404).json({message:"User not found"})

}
return res.status(200).json({user})
})

module.exports = router ;