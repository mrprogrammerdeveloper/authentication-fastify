import {randomBytes, verify} from 'crypto'
import { getCollection } from './dbController'
import { FastifyReply, FastifyRequest } from 'fastify'
import { createRandomToken, hashText } from './cryptoController'
import { createTransport } from 'nodemailer'
import { option, verifyEmailSchema } from '../Schema/emailSchema'
import { sendEmail } from './emailController'



interface paramVerifyEmailScheme{
    token : any 
}
const VerifyEmailToken = async (req : FastifyRequest<{Querystring : paramVerifyEmailScheme}> , rep : FastifyReply)=>{
    const token = String(req.query.token)

    const veriftEmailCollection = await getCollection('verifyEmailToken' , 'token')
    const user = await veriftEmailCollection.findOne({token : token})

    if(user && user.expired > new Date().getTime()){
        rep.send({Meta : {isVerified : true , statusCode : 200}})
    }

    rep.send({Meta : {isVerified : false , statusCode : 500}})
}

const sendVerifyEmail = async(req : FastifyRequest<{Body : verifyEmailSchema}> , rep : FastifyReply)=>{
    const token = await createRandomToken('vertifyEmail')
    
    const mailOption = {
        from : 'rezaazizian197@gmail.com' ,
        to : String(req.body.email),
        subject : 'test' , 
        html : `<h1>Verify Your Email Adress</h1>
                <h2>Hey ${req.body.username}</h2>
                <P>Thanks for registration for an account</p>
                <P>Befor we get started,we just need to confirm that this is you. </p>
    
                <a href='http://[::1]:8080/EmailVerify?token=${String(token)}' style="display: inline-block; padding: 12px 24px; background-color: #4CAF50; 
                color: white; text-decoration: none; border-radius: 4px; margin-top: 20px;"> Verfiy Email</a>
        `
    }

    const email = await sendEmail(mailOption)
    if(email){
        rep.send({Meta : {statucode : 200 , emailSend : true }})
    }else{
        rep.send({Meta : {statucode : 500 , emailSend : false }})
    }
    
}

export{VerifyEmailToken , sendVerifyEmail}