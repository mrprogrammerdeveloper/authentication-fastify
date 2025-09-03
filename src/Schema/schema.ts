interface message {
    success ?: Boolean , 
    messageContent ?: String ,
    statusCode ?: Number,
    error ?: String
}
interface response {
    data ?: object,
    Meta :message
}


export {message , response}