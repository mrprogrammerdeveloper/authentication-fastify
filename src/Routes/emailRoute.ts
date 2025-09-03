import { FastifyInstance } from "fastify";
import { sendVerifyEmail, VerifyEmailToken } from "../Controller/verifyEmailController";

const sendVerifyMailRoute = (instace : FastifyInstance)=>{
    instace.post('/sendEmailVerify' , sendVerifyEmail)
}
const verifyEmailRoute = (instace : FastifyInstance)=>{
    instace.get('/EmailVerify' , VerifyEmailToken)
}
export {sendVerifyMailRoute , verifyEmailRoute}