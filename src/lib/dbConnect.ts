import mongoose from "mongoose";

//typescript injection as interface

type ConnectionObject = {
    isConnected?:number;

}
const connection:ConnectionObject = {};

//void -> mean ts doesn't care which datatype is returinging 
async function dbConnect():Promise <void> {
    if(connection.isConnected){
        console.log("Already connected to db");
        return;
    }

    try {
       const db =  await  mongoose.connect(process.env.MONGO_DB_URI || '',{});

       connection.isConnected = db.connections[0].readyState;

       console.log("Connected to MongoDB");

    } catch (error) {
        console.error("Failed to connect to MongoDB", error);
        process.exit(1);
    }
}

export default dbConnect