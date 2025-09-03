import { FastifyReply, FastifyRequest } from 'fastify'
import {createTransport, Transport, Transporter} from 'nodemailer'
import { ObjectId } from 'mongodb'
import { argon2id, hash } from 'argon2'
import { hashText } from './cryptoController'
import { option } from '../Schema/emailSchema'



const sendEmail = async (mailOption : object )=>{
    const transport = await createTransport(option)
    return new Promise((resolve)=>{
        transport.sendMail(mailOption , (err , info)=>{
            if(err) {
                resolve({success : false , emailSend : false , Error : err})
            }else{
                resolve({success : true , emailSend : true , response : info.response })
            }
        })
    })
}

export {sendEmail}