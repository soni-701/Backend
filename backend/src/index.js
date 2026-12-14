import dotenv from  'dotenv';
import connectDB from './db/index.js';
import { app } from './app.js';

dotenv.config({
    path: './env'
})

connectDB()
.then(()=>{
    app.listen(process.env.PORT || 8000 ,()=>{
        console.log(`server is running on port ${process.env.PORT}`)
    })
})
.catch((error)=>{
    console.log("Mongodb connection failed ",error);
})








/*
import express from 'express';
const app=express();

(async ()=>{
    try {
        await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)
        app.on("error",(err)=>{
            consoel.log("Error in Db connetction",err);
            throw err;
        })
        app.listen(process.env.PORT,()=>{
            console.log(`sercer is running on port ${process.env.PORT}`);
        })
    } catch (error) {
        console.log("Error in Db connetction",error);
        throw err
    }
})*/