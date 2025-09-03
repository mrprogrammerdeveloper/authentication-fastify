import { FastifyInstance } from "fastify";
import { userUpdatePassword } from "../Schema/userSchem";
import { updatePssword } from "../Controller/updateController";

const updatePasswordRoute = (instance : FastifyInstance)=>{
    instance.post<{Body : userUpdatePassword}>('/updatePssword' , updatePssword)
}
export {updatePasswordRoute}