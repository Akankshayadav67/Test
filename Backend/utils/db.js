import mongoose, { connect } from "mongoose";


const dbCon=async()=>{
    try{
     await mongoose.connect(process.env.DB_URL) 
      console.log('mongodb is conntectd') 
    } catch(error){
       console.log(error)
    }
    
}
export default dbCon