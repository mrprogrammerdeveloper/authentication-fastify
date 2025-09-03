import { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";
import {createUserBodySchema ,createUserSchema , loginUserBodySchema , loginUserSchema, resetPasswordBodySchema, resetPasswordUsertSchema} from '../Schema/userSchem'
import { createUserDBController, loginUser } from "../Controller/userController";
import {forgetPassword, resetPassword, SendResetPasswordEmail } from "../Controller/resetlPasswordController";
import { verifyToken } from "../Controller/authorizationController";

const createUserDBRoute = (instance : FastifyInstance )=>{
    instance.post<{Body : createUserBodySchema}> ('/sign_up', {schema : createUserSchema} , createUserDBController)
}
const loginUserRoute = (instance : FastifyInstance)=>{
    instance.post<{Body :loginUserBodySchema }> ('/login' , {schema : loginUserSchema} , loginUser)
}
const resetPasswordUsertRoute = (instance : FastifyInstance)=>{
    instance.addHook('preHandler' , authorization )
    instance.post<{Body:resetPasswordBodySchema}>('/sendResetPasswordUserEmail' , resetPassword)

}
const forgetPasswordRoute = (instance : FastifyInstance)=>{
    instance.post<{Body:resetPasswordBodySchema}>('/forgetPassword' , forgetPassword)

}

const authorization = async (req : FastifyRequest<{Body :resetPasswordUsertSchema }> , rep : FastifyReply )=>{
    const Barer = req.headers.authorization
    if(Barer?.includes('Barer')){
        const token = Barer.substring(7)
        const verify = await verifyToken(String(token))
        if(verify.Meta.statusCode == 200) {
            return rep.send ({authorization : true , tokenValidity  : true })
        }
    }
    return rep.send ({authorization : false , tokenValidity  : false })
    
    
}
export {createUserDBRoute,loginUserRoute , resetPasswordUsertRoute , forgetPasswordRoute}