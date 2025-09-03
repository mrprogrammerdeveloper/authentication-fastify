import jwt, { JwtPayload, SignOptions, TokenExpiredError } from 'jsonwebtoken'
import { payloadSchema, resetPasswordBodySchema } from '../Schema/userSchem'
import { message, response } from '../Schema/schema'

const optionSingJwt :SignOptions = {
    algorithm : 'HS256',
    expiresIn : '24d'
}


const createToken = async (payload : payloadSchema)  =>{
     const token = await jwt.sign(payload ,String(process.env.secret_key_jwt) , optionSingJwt)
     return token
}
const verifyToken = async(token : string) =>{
    let message : message
    let response : response
    try{
        const data  = await jwt.verify(token , String(process.env.secret_key_jwt), optionSingJwt)
        if(data){
            message = {
                statusCode : 200 , 
                success : true,
                messageContent : 'token is valid'
            }
            response = {
                data : Object(data),
                Meta : message
            }
        }
    }catch(err){
        
        if(err = TokenExpiredError)
        {
            message = {
                statusCode : 401 , 
                success : false,
                messageContent : 'token is expired'
            }
            return {Meta : message}
        }
    }
    message = {
        statusCode : 401 , 
        success : false,
        messageContent : 'something wrong'
    }
    return {Meta : message}
    
}
export {createToken , verifyToken}