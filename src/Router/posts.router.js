const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const UserModel = require('../models/usermodel');
router.post('/create', async (req,res) =>{
    const token = req.cookies.token;
    if (!token) {
        return res.status(401).json({
            message: "Unauthorized"
        })
    }
    try {
       const decoded = jwt.verify(token, process.env.JWT_SECRET);
       const user = await UserModel.findOne({_id: decoded.id});
       console.log(user);
    }
    catch (err) {
        return res.status(401).json({
            message: "token is invalid"
        })
    }
    res.send("post created successfully ")
})
module.exports = router;