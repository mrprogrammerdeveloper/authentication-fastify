import { FastifyReply, FastifyRequest } from "fastify"
import { getCollection } from "./dbController"
import { userUpdatePassword } from "../Schema/userSchem"

const updatePssword = async(req  : FastifyRequest<{Body:userUpdatePassword}> , rep : FastifyReply)=>{
    const {email , password} = req.body
    const userCollection = await getCollection('authenticationDB' , 'user')
    const update = await userCollection.updateOne({email : email} , {$set : {password : password}})
    if(update.matchedCount == 0){
        return rep.send({Meta :{success : false , isExist : false , isModified : false}})
    }
    if(update.modifiedCount == 0){
        return rep.send({Meta :{success : false , isExist : true , isModified : false}})
    }
    return rep.send({Meta : {success : true , isModified : true , isExist : true}})
    
}
export {updatePssword}