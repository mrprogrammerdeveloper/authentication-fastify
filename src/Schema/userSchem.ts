import {message} from './schema'

interface createUserBodySchema{
    name : String , 
    age : Number , 
    username : String , 
    password : String  , 
    email : String
 }
 interface loginUserBodySchema{
    email : String , 
    password : String
}
interface resetPasswordBodySchema{
    email ?: String ,
    username ?: String,
    token ?:String
}
interface payloadSchema{
    email : String , 
    role ?: String , 
    aud : String , 
    jti : String ,
    user_id:String
}
interface resetPasswordUsertSchema {
    token : String
}
const loginUserSchema = {
    body : {
        type : 'object' , 
        properties:{
        email : {type:'string' , format : 'email'},
        password : {type : 'string' , minLength : 8 , pattern : '(?=.*[A-Z])(?=.*[!@#$%^&*()])(?=.*[a-z])(?=.*[0-9]).{8,}'} 
    },
    required: ['password' , 'email']
    }
}
 const createUserSchema  = {
    body : {
        type : 'object' , 
        properties:{
        name :{type:'string' , minLength : 3},
        age : {type: 'number' , exclusiveMinimum : 0 },
        email : {type:'string' , format : 'email'},
        username: {type:'string' , minLength : 3},
        password : {type : 'string' , minLength : 8 , pattern : '(?=.*[A-Z])(?=.*[!@#$%^&*()])(?=.*[a-z])(?=.*[0-9]).{8,}'} ,
    },
    required: ['username' , 'name' , 'password' , 'age' , 'email']
    }
 }
interface userUpdatePassword {
    email : String , 
    password : String
}


 export {createUserBodySchema ,userUpdatePassword, resetPasswordBodySchema, createUserSchema,loginUserSchema,loginUserBodySchema , payloadSchema , resetPasswordUsertSchema}
