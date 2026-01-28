import { UserModel } from './../../DB/models/User.model.js';
import bcrypt from 'bcrypt';
import CryptoJS from 'crypto-js';
import jwt from 'jsonwebtoken';
import joi from 'joi';
import { EventEmitter } from 'events';
import { sendEmail } from '../../service/sendEmail.js';
import { customAlphabet, nanoid } from 'nanoid';   // ✅ fixed import
import { revokeTokenModel } from '../../DB/models/revokeToken.js';

//============================= Sign Up =============================
export const signUp = async (req, res, next) => {
  try {
    const { name, email, password, confirmedPassword, phone, gender, age } = req.body;

    if (await UserModel.findOne({ email })) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const hashed = await bcrypt.hash(password, 10);
    let encryptedPhone = CryptoJS.AES.encrypt(phone, "youssef_123").toString();
    const token = jwt.sign({ email }, "youssef_confirmed", { expiresIn: '1h' });
    const link = `http://localhost:3000/users/confirmEmail/${token}`;

    const isSend = await sendEmail({
      to: email,
      subject: "confirm Email",
      html: `<a href='${link}'>confirm Email</a>`
    });

    if (!isSend) {
      return res.status(400).json({ message: "fail to send Email" });
    }

    const user = await UserModel.create({
      name,
      email,
      password: hashed,
      phone: encryptedPhone,
      gender,
      age
    });

    return res.status(201).json({ message: "User created successfully", user });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error", error: error.message });
  }
};

//============================= Confirm Email =============================
export const confirmEmail = async (req, res, next) => {
  try {
    const { token } = req.params;
    if (!token) {
      return res.status(400).json({ message: "Token is required" });
    }

    const decoded = jwt.verify(token, "youssef_confirmed");
    const user = await UserModel.findOne({ email: decoded.email });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.confirmed = true;
    await user.save();

    return res.status(200).json({ message: "Email confirmed successfully" });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error", error: error.message });
  }
};

//============================= Sign In =============================
export const signIn=async (req,res,next)=>{
    try {
const {email,password}=req.body;
    const user=await UserModel.findOne({email})
    if(!user){
        return res.status(404).json({message:"Email not exist"});
    }

    const match=await bcrypt.compare(password,user.password);
    if(!match){
        return res.status(400).json({message:"Incorrect password"});
    }
    const access_token=jwt.sign({id: user._id, email,},user.role =="user"? "youssef_123": "youssef_1234",{expiresIn:"1h",jwtid:nanoid()});
  
    const refresh_token=jwt.sign({id: user._id, email,},   user.role =="user"? "youssef_123": "youssef_1234",{expiresIn:"1y",jwtid:nanoid()});
    return res.status(200).json({message:"User signed in successfully",access_token});

}
 catch (error) {
    return res.status(500).json({message:"Internal server error",error:error.message});
}}
//============================= Get profile =============================
export const getProfile=async (req,res,next)=>{
    try {

var phone = CryptoJS.AES.decrypt(user.phone,"youssef_123").toString(CryptoJS.enc.Utf8);
return res.status(200).json({message:"User profile",user:{...user,phone}});
    }
 catch (error) {
    return res.status(500).json({message:"Internal server error",error:error.message});
}}
//==================log Out=====================
export const logOut=async (req,res,next)=>{
    try {
const revokeToken=await revokeTokenModel.create({
tokenID: req.decoded.jti,
expireAt:req.decoded.exp
})
    
    }
 catch (error) {
    return res.status(500).json({message:"Internal server error",error:error.message});
}}
//==================Refresh Token=====================
export const refreshToken=async (req,res,next)=>{
    try {
const {authentication}=req.headers
const [prefix,token]=authentication.split(" ")||[];
if(!prefix||!token){
    return res.status(401).json({message:"Invalid token"});
}
let signature="";
if(prefix==="user"){
    signature="youssef_123";
}
else if(prefix==="Admin"){
    signature="youssef_1234";}
    else{
        return res.status(401).json({message:"Invalid token"});
    }
const decoded=jwt.verify(authentication,"youssef_123");
const revoked=await revokeTokenModel.findOne({tokenID:decoded.jti});
if(revoked){
    return res.status(400).json({message:"Please Log in again!"});
}
const user=await UserModel.findOne({email:decoded.email});
if(!user){
    return res.status(404).json({message:"User not found"});
}
  const access_token=jwt.sign({id: user._id, email,},user.role =="user"? "youssef_123": "youssef_1234",{expiresIn:"1h",jwtid:nanoid()});
  
    const refresh_token=jwt.sign({id: user._id, email,},   user.role =="user"? "youssef_123": "youssef_1234",{expiresIn:"1y",jwtid:nanoid()});
    return res.status(200).json({message:"User signed in successfully",access_token,refresh_token});

}

 catch (error) {
    return res.status(500).json({message:"Internal server error",error:error.message});
}}
//=======================UpdatePassword================
export const updatePassword=async (req,res,next)=>{
    try {
const {oldPassword,newPassword}=req.body
const compare=bcrypt.compareSync(oldPassword,req.user.password);
if (!compare){
throw new Error("invalidPassword")
}
const hash =await bcrypt.hash(newPassword,10); 
req.user.password=hash
await req.user.save()
await revokeTokenModel.create({
    idToken:req?.decoded.jti,
})


return res.status(200).json({message:"password is successfully updated"})
    }
 catch (error) {
    return res.status(500).json({message:"Internal server error",error:error.message});
}}
//=======================ForgetPassword================
export const forgetPassword=async (req,res,next)=>{
    try {
const eventEmitter=new EventEmitter()
const {email}=req.body
 const user=await UserModel.findOne({email})
    if(!user){
        return res.status(404).json({message:"Email not exist"});
    }
    const otp = customAlphapet("0123456789",7)()
    eventEmitter.emit("forgetPassword",{email,otp})
    
user.otp=await bcrypt.hash(otp);
await user.save()
return res.status(200).json({message:"success"})
}
 catch (error) {
    return res.status(500).json({message:"Internal server error",error:error.message});
}}
//=======================ResetPassword================
export const resetPassword=async (req,res,next)=>{
    try {
const {email,otp,newPassword}=req.body
 const user=await UserModel.findOne({email,otp:{$exists: true}})
    if(!user){
        return res.status(404).json({message:"Email not exist"});
    }
const compare=bcrypt.compareSync(otp,user?.otp);
if (!compare){
throw new Error("invalid OTP")
}   
user.otp=await bcrypt.hash(otp);
await user.save()
const hash =await bcrypt.hash(newPassword);
await user.updateOne({email},{password:hash,$unset:{otp:" "} })

return res.status(200).json({message:"success"})
}

 catch (error) {
    return res.status(500).json({message:"Internal server error",error:error.message});
}}
//============================= Update profile =============================
export const updateProfile=async (req,res,next)=>{
    try {
const {name,email,phone,gender,age}=req.body
if(name){req.user.name=name}
if(email){
     const user=await UserModel.findOne({email})
    if(user){
        return res.status(401).json({message:"Email already exist"});
    }
    const link = `http://localhost:3000/users/confirmEmail/${token}`;

const {email}=data;
const token= await jwt.sign({email},"Y22",{expiresIn: 60 * 3 })

const isSend=await sendEmail({to:email,subject:"confirm Email",html:`<a href='${link}'>confirm Email</a>`})
if (!isSend){
 return res.status(400).json({message:"fail to send Email"})    
}
req.user.email=email
req.user.confirmed=false
}
if(phone){
    let encyrptedPhone=CryptoJS.AES.encrypt(phone,"youssef_123").toString();
    req.user.phone=encyrptedPhone}
if(gender){req.user.gender=gender}
if(age){req.user.age=age}
await req.user.save()
return res.status(200).json({message:"success",user:req.user})
}catch (error) {
    return res.status(500).json({message:"Internal server error",error:error.message});
}}
//============================= Get profile data=============================
export const getProfileData=async (req,res,next)=>{
    try {
const {id}=req.params
const user=await UserModel.findById({id}).select("name image email ")
    if(user){
        return res.status(401).json({message:"Email already exist"});
    }
    return res.status(200).json({message:"success",user})
    }
 catch (error) {
    return res.status(500).json({message:"Internal server error",error:error.message});
}}
//============================= Freeze profile =============================
export const freezeProfile=async (req,res,next)=>{
    try {
const {id}=req.params
if(id&&req.user.role!=="admin"){
throw new Error("you are not authorized to freeze that account");
}
const user =await UserModel.updateOne(
    {
        _id: id||req.user._id,
        isDeleted:{$exists:False}
    },
    {isDeleted:true,deletedBy:req.user.id},
    {$inc:{__v}}
)
user.matchedCount? res.status(200).json({message:"success"}): res.status(400).json({message:"fail to freeze"})
}catch (error) {
    return res.status(500).json({message:"Internal server error",error:error.message});
}}
//============================= Unfreeze profile =============================
export const unfreezeProfile=async (req,res,next)=>{
    try {
const {id}=req.params
if(id&&req.user.role!=="admin"){
throw new Error("you are not authorized to freeze that account");
}
const user =await UserModel.updateOne(
    {
        _id: id||req.user._id,
        isDeleted:{$exists:true}
    },
    {$unset:{isDeleted:"",deletedBy:""}},
    {$inc:{__v}}
)
user.matchedCount? res.status(200).json({message:"success"}): res.status(400).json({message:"fail to unfreeze"})
}catch (error) {
    return res.status(500).json({message:"Internal server error",error:error.message});
}}