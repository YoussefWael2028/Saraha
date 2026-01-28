eventEmitter.on("forgetPassword",async(data)=>{
const {email,otp} =data;
const isSend=await sendEmail({to:email,subject:"forgetPassword",html:`<h1>Otp: ${otp}</h1>`})
if (!isSend){
 return res.status(400).json({message:"fail to send Email"})    
}
})