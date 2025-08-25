const mongoose=require('mongoose');

const conncetDb=async()=>{
    try{

        const conn=await mongoose.connect(process.env.MONGO_URL)
        console.log(`Connected to Mongo Database ${conn.connection.host}`)
    }catch(error){
        console.log(`Error in Mongodb ${error}`)
    }
}


module.exports=conncetDb;