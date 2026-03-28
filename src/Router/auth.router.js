const express = require('express');
const router = express.Router();
const authcontroller= require('../controllers/auth.controllers');

router.post('/register', authcontroller.registerUser);

router.get('/test',(req,res) =>{
    console.log("cookies" , req.cookies)
    res.json({
        message: "test route",
        cookie : req.cookies
    })
})

module.exports = router;