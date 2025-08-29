const express=require('express');
const router=express.Router();
const {register, login, getUserProfile, logout}=require("../controller/userController");
const { jwtAuthMiddleware } = require('../utils/jwt');


router.post('/register', register);
router.post('/login', login);
router.get('/profile',jwtAuthMiddleware,getUserProfile);
router.get('/logout',jwtAuthMiddleware,logout);

module.exports=router;


