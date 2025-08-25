const express= require("express");
const app=express();

app.use(express.json());

const bodyParser = require('body-parser');
app.use(bodyParser.json());

const cookieParser = require("cookie-parser");
app.use(cookieParser());

const dotenv=require("dotenv");
dotenv.config();

const connectDB=require("./config/db");
connectDB();

const userRoutes=require("./routes/usersRoute");
app.use('/api/users',userRoutes)

app.get('/',(req,res)=>{
    res.send("Welcome To Grocery Store")
});

const port= process.env.PORT || 1006
app.listen(port,()=>{
    console.log(`Server is listening PORT ${port}`)
})

//npm run dev