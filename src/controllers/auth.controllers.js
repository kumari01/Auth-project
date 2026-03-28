const UserModel = require('../models/usermodel');
const jwt = require('jsonwebtoken');
async function registerUser(req,res){
    const {username, email, password} = req.body;
    const existingUser = await UserModel.findOne({email});
    
    if(existingUser){
        return res.status(409).json({
            message: "User with this email already exists"
        })
    }

    const user =await  UserModel.create({
        username, email,password
    })
    const token = jwt.sign({id:user._id} , process.env.JWT_SECRET)
    res.cookie("token", token)
    res.status(201).json({
        Message:   "User registered successfully",
        user
    })

}
module.exports = {registerUser}