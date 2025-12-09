// require('dotenv').config({path: './env'})

import { configDotenv } from "dotenv";

import connectDB from "./db/index.js";

import { app } from "./app.js";

configDotenv();

connectDB()
  .then(() => {
    app.on("error", () => {
      console.log("ERROR: ", error);
      throw error;
    });
    app.listen(process.env.PORT || 8000, () => {
      console.log(`Server is runnig at port: ${process.env.PORT}`);
    });
  })
  .catch((err) => {
    console.log("MongoDB connection failed!!", err);
  });

  

/*import e from "express";
const app=e()
;(async()=>{
  try{
    await mongoose.connect(`${process.env.MONGODB_URL}/${DB_NAME}`)
    app.on("error",()=>{
      console.log("ERROR: ",error);
      throw error
    })
    app.listen(process.env.PORT,()=>{
      console.log(`App is listening on port ${process.env.PORT}`);
    })

  }catch(error){
    console.error("ERROR: ",error);
    throw error
  }
})()*/
