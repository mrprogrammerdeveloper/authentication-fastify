import { ObjectId } from "mongodb"

interface verifyEmailSchema{
    username : String , 
    email : String,
    user_id : ObjectId
}

const option ={
    service : 'gmail',
    auth:{
        user :'rezaazizian197@gmail.com' , 
        pass : 'qdrt ltoq rrwt qwvo'
    }
}

export {option , verifyEmailSchema}