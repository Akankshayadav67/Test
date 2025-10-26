import express from 'express';
import dbCon from './utils/db.js';
import dotenv from 'dotenv';
import cors  from  'cors'
import router from'./routes/routes.js';
dotenv.config()
const app=express()

//mongodb
dbCon()
app.use(express.json());
app.use(cors())
app.use('/api',router)
app.listen(5000, () => {
  console.log("server is running on port 5000");
//app.listen(process.env.PORT,()=>{
    //console.log('server.is running');
})