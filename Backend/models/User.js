import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true, // optional
  },
  fathername: {
    type: String,
  },
  email: {
    type: String,
    unique: true,
  },
  phone: {
    type: String,
  },
});

// Model banao aur export karo
const UserModels = mongoose.model("User", userSchema);

export default UserModels;


      
    