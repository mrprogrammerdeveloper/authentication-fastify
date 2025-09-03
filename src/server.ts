import Fastify from 'fastify'
import * as dotenv from 'dotenv'
import { createUserDBRoute, loginUserRoute, resetPasswordUsertRoute , forgetPasswordRoute } from './Routes/UserRoute'
import { sendVerifyMailRoute, verifyEmailRoute } from './Routes/emailRoute'
import { updatePasswordRoute } from './Routes/updateRoute'




dotenv.config()
const server = Fastify()
server.register(require('@fastify/jwt') , {secret: String(process.env.secret_key_jwt)})


server.register(createUserDBRoute)
server.register(loginUserRoute)
server.register(sendVerifyMailRoute)
server.register(verifyEmailRoute)
server.register(resetPasswordUsertRoute)
server.register(forgetPasswordRoute)
server.register(updatePasswordRoute)

server.listen({port : Number(process.env.PORT)} , (err , address)=>{
    if(err) throw err
    console.log('server is running on ',  address)
})