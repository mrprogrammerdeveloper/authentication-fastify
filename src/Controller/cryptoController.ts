import { argon2id, hash, verify } from "argon2"
import { getCollection } from "./dbController"
import {randomBytes} from 'crypto'

const optionHashPassword = {
    type : argon2id , 
    memoryCost :2**16 ,
    timeCost : 4,
    hashLength : 32,
    raw : false
}

const hashText = async(text:string) =>{
    return await hash(text , optionHashPassword)
}
const verifyText = async(text:string , hashText : string) =>{
    return verify(text,hashText)
}

const createRandomToken = async (collectonName : string)=>{
    const token = await hashText(randomBytes(64).toString('hex'))
    const expiredTime =  new Date().getTime()+(10*1000*60)

    const veriftEmailCollection = await getCollection('forgetPassword' , collectonName )
    await veriftEmailCollection.insertOne({token : token , expired : expiredTime})

    return token
}
export {hashText,verifyText ,createRandomToken }