import { Request, Response } from "express";
import  Jwt  from "jsonwebtoken";
import { User } from "../models/User.js";
import bcrypt from 'bcrypt'
import { AuthRequest } from "../middleware/isAuth.js";


//helper to generate tokens
const generateToken = (id:string)=>{
    return Jwt.sign({id}, process.env.JWT_SECRET as string, {expiresIn: '7d'})
}

//register a new user
//path => /api/auth/register

export const registerUser = async (req:Request, res:Response): Promise<void> => {
   try {
     const {name,email, password, phone, role} = req.body;

     if(!name || !email || !password){
     res.status(400).json({message: "Please enter all required fields"});
     return;
     }

     //check if user exists
     const userExists = await User.findOne({email})
     if(userExists){
        res.status(400).json({message: "User already exists"});
        return;
     }

     //hash password
     const salt = await bcrypt.genSalt(10);
     const hashedPassword = await bcrypt.hash(password, salt)

     //create user
     const user = await User.create({
           name,
           email,
           password: hashedPassword,
           phone,
           role
     })

     if(user){
        res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            phone: user.phone,
            role: user.role,
            token: generateToken(user._id.toString())
        })
     }else{
        res.status(400).json({ message: "Invalid user data"})
     }

   } catch (error: any) { 
      console.log(error);
      res.status(400).json({message: error.message})
   }  
}

//login a user & get token
//path => /api/auth/login

export const loginUser = async (req:Request, res:Response): Promise<void> => {
   try {
     
     const {email, password} = req.body;

     if(!email || !password){
         res.status(400).json({message: "Please provide email and password!"});
         return;
     }

     //check for user
     const user = await User.findOne({email});
     if(!user){
         res.status(401).json({message: "Invalid email or password"});
         return;
     }

     // check if password matches (user.password is not undefined because we queried it)
     const isMatch = await bcrypt.compare(password, user.password || "")
     if(!isMatch){
         res.status(401).json({message: "Invalid email or password"});
         return;
     }    
    res.status(200).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            phone: user.phone,
            role: user.role,
            token: generateToken(user._id.toString())
    })

   } catch (error:any) {
     console.log(error);
      res.status(400).json({message: error.message})
   }  
}

//get a user profile
//path => /api/auth/me
//@access private

export const getMe = async (req: AuthRequest, res:Response): Promise<void> => {
   try {
     if(!req.user){
         res.status(401).json({message: "Not authorized"})
         return;
     }
     res.json(req.user)
   } catch (error: any) {
      console.log(error)
       res.status(400).json({ message: error.message})
   }  
}