const express=require('express');
const router=express.Router();
const {register, login, getUserProfile}=require("../controller/userController");
const { jwtAuthMiddleware } = require('../utils/jwt');


router.post('/register', register);
router.post('/login', login);
router.get('/profile',jwtAuthMiddleware,getUserProfile);

module.exports=router;


