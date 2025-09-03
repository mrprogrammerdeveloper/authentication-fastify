import  {FastifyReply, FastifyRequest } from "fastify"
import { createUserBodySchema  , loginUserSchema,loginUserBodySchema ,payloadSchema} from "../Schema/userSchem"
import {getCollection} from './dbController'
import { createToken } from "./authorizationController"
import {message, response} from '../Schema/schema'
import { hashText, verifyText } from "./cryptoController"




const createUserDBController = async (req : FastifyRequest<{Body : createUserBodySchema}> , rep : FastifyReply)=>{
    
    const password  = await hashText (String(req.body.password))
    console.log(password)
    const newUser = {
        name : req.body.name , 
        age : req.body.age, 
        email: req.body.email , 
        username : req.body.username,
        password :password ,
    }

    let message : message
    let response : response
    try{
       const userCollection = await getCollection('authenticationDB','user')

        const existUser = await userCollection.findOne({email : newUser.email} , {projection : {name : 0 , age : 0 , password : 0 , id : 0 , username :0}})

        if(existUser) {
            message = {
                success : false,
                messageContent : "user exist"
            }
        }else{
            await userCollection.insertOne(newUser)
        
            message = {
                statusCode : 200 , 
                messageContent : 'user created' , 
                success : true
            }
        }
        response = {
            Meta : message,
            data :newUser
        }
        rep.send(message)
    }catch(err){
        if(err) {
            message = {
                
                statusCode : 400 , 
                success : false,
                error : String(err)
            }
            
            rep.send(message)
           
        }
    }
}

const loginUser = async (req : FastifyRequest<{Body : loginUserBodySchema}> , rep : FastifyReply)=>{
    const userInput = {
        email : req.body.email , 
        password : req.body.password
    }

    let message : message;
    let res : response

    const userCollection = await getCollection('authenticationDB' , 'user')
    const user = await userCollection.findOne({email : userInput.email} ,{projection : {name : 0 , age : 0  , username :0}})
    
    if(user){
        
        const verifyUser = await verifyText(user.password , String(userInput.password))
        
        if(verifyUser){
            message = {
                statusCode : 200 , 
                messageContent : 'user login',
                success : true
            }
            
            const token = await createToken({email : String(userInput.email),user_id : String(user._id) ,  aud:"authenticationUser" , jti:'sfdsfdfs'})
            rep.header('authorization' , `Barer ${token}`)
            res = {
                Meta : message
            }
        }else{
            message = {
                statusCode : 401 , 
                messageContent : 'wrong password or email',
                success : false,
            }
            
            res = {
                Meta : message
            }
        }
    }else{
        message = {
            statusCode : 401 , 
            messageContent : 'wrong password or email',
            success : false
        }
        res = {
            Meta : message
        }
    }
    
    rep.send(res)
}



export {createUserDBController,loginUser}