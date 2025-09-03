import { MongoClient } from "mongodb"


const connectDB = async ()=>{
    const client = await new MongoClient(String(process.env.mongodb_uri))
    return client
}

const getDB = async(dbName : string )=>{
    const client = await connectDB()
    const db = await client.db(dbName)
    return db
}

const getCollection = async (dbName : string , collectionName : string)=>{
    const db = await getDB(dbName)
    const collection = await db.collection(collectionName)
    return collection
} 

export {getCollection , getDB}