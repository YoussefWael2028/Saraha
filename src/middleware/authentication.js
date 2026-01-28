import jwt from "jsonwebtoken";

import { UserModel } from "../DB/models/User.model.js";
import { revokeTokenModel } from "../DB/models/revokeToken.js";
export const authentication=async (req,res,next)=>{
    try{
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
if(!user.confirmed){
    return res.status(400).json({message:"confirm enail first"});
}
req.user=user
req.decoded=decoded
return next();
}
catch(error){
    return res.status(401).json({message:"Invalid token",error:error.message});
}
}