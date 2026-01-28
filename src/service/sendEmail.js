import nodemailer from "nodemailer";
export const sendEmail=async({to,subject,html,attachments})=>{
    const transporter = nodemailer.createTransport({
  port: 465,
  secure: true, 
  service: "Gmail",
  auth: {
    user: "maddison53@ethereal.email",
    pass: "jn7jnAPss4f63QBp6D",
  },
});

  const info = await transporter.sendMail({
    from: '"admin" <youssefwaelsamy@gmail.com>',
    to: to|| "a21135222@gmail.com", 
    subject: subject||"Hello ✔",
    html:html|| "<b>Hello world?</b>", 
    attachments: attachments|| []
});
 if(info.accepted.length>0){
    return true;
 }
 else{
    return false;
 }
}

