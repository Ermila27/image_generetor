 import mongoose from 'mongoose'
 import db from '../config/config.js'
import bcrypt  from "bcrypt"

  const userSchema=new mongoose.Schema({
    username: { type: String, required: true },  
    email:{type:String ,required:true ,unique:true},
    password: { type: String, required: true },    // Make 'name' required
    credit:{type:Number,default:5},
    history: [
      {
        prompt: { type: String, required: false }, // Only required in history
        imageUrl: { type: String, required: true }, // Optional for history
        createdAt: { type: Date, default: Date.now }
      }
    ]

    })
    userSchema.pre("save", async function (next) {
        if (!this.isModified("password")) return next();  // Check if password is modified
        this.password = await bcrypt.hash(this.password, 10);  // Hash password
        next();  
    });
    
 const usermodel=mongoose.model('user' ,userSchema);
 export default usermodel;