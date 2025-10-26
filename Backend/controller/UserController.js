import UserModels from "../models/User.js";

const createUser = async (req, res) => {
  try {
    const { name, fathername, email, phone } = req.body;

    const NewUser = new UserModels({
      name,
      fathername,
      email,
      phone,
    });

    await NewUser.save();

    // success response
    res.status(201).json({
      success: true,
      message: "User created successfully",
      user: NewUser,
    });
  } catch (error) {
    // error response
    res.status(500).json({
      success: false,
      message: "Something went wrong",
      error: error.message,
    });
  }
};
const GetUser= async(req,res)=>{
  try{
    const User= await UserModels.find();
    if (!User){
        return res.status(404).json({success:false,message:'user not found'})
    }
    res.status(200).json({success:true,User})
  }catch(error) {
    console.log(error)
    return res.status(500).json({success:false,message:'internal server error'})

  }

}

//update user
 const Updateuser=async(req,res)=>{
    try{
        const  userId = req.params.id;
      const Updateuser = await UserModels.findByIdAndUpdate(userId,req.body,
      {new:true} )
      if(! Updateuser){
         return res.status(404).json({success:false,message:'user not found'})
      }
      res.status(200).json({success:true,message:'user updated successfully',
         Updateuser})
    } catch (error){
     console.log(error)
         return res.status(500).json({success:false,message:'internal server error'})
    }
 }
// Delete user API

const DeleteUser=async(req,res)=>{
try{
   const UserID=req.params.id
   const deleteUser= await UserModels.findByIdAndDelete(UserID)
   if (!deleteUser){
      return res. status(404).json({success:false,message:"user not found"})
   }
   res.status(200).json({success:true,message:'user deleted successfully'})
} catch (error) {
     console.log(error)
         return res.status(500).json({success:false,message:'internal server error'})
}
}
export {createUser,GetUser,Updateuser,DeleteUser};
