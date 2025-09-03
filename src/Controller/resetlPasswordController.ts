import { FastifyReply, FastifyRequest } from "fastify";
import { resetPasswordBodySchema } from "../Schema/userSchem";
import { verifyToken } from "./authorizationController";
import { createRandomToken } from "./cryptoController";
import { sendEmail } from "./emailController";

const forgetPassword = async (req : FastifyRequest<{Body:resetPasswordBodySchema}> , rep : FastifyReply)=>{
    const {email } = req.body
    const token = await createRandomToken('resetPasswordToken')
    const response = await SendResetPasswordEmail(String(email) , token)
    console.log(response)
}
const resetPassword = async (req : FastifyRequest<{Body:resetPasswordBodySchema}> , rep : FastifyReply)=>{
    rep.send({success : true , authorization : true})
}

const SendResetPasswordEmail = async(email : String , token : String)=>{
    const mailOption = {
        from : 'rezaazizian197@gmail.com' ,
        to : String(email),
        subject : 'test' , 
        html : `<h1Rest Password</h1>
                <P>Click on link to reset you password </p>
    
                <a href='http://[::1]:8080/resetPassword?token=${String(token)}' style="display: inline-block; padding: 12px 24px; background-color: #4CAF50; 
                color: white; text-decoration: none; border-radius: 4px; margin-top: 20px;"> Reset Password</a>
        `
    }
    const emailResponse = await sendEmail(mailOption)
    return emailResponse
}


export {SendResetPasswordEmail , resetPassword , forgetPassword}