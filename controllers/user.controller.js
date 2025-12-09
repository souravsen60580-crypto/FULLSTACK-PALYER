import { asyncHandler } from "../utils/asynchandler.js";

import { ApiError } from "../utils/ApiError.js";

import { User } from "../models/user.model.js";

import { uploadOnCloudinary } from "../utils/cloudinary.js";

import { ApiResponse } from "../utils/ApiResponse.js";


const registerUser=asyncHandler(async(req,res)=>{
  //how to register 
  //get user details from frontend
  //validation - not empty
  //check if user is already exist : username, email
  //ceck images,check for avatar
  //upload them to cloudinary, avatar
  //crate user object(for mongodb)-create entry in db
  //remove password and refresh token field from response
  //check for user creation
  //return res

  const {fullName,email,username,password}=req.body
  console.log("email",email);


  // if(fullname===""){
  //   throw new ApiError(400,"fullname is required")
  // }

  if(
    [fullName,email,username,password].some((field)=>field?.trim()==="")//it means after trim if it is still empty string
  ){
    throw new ApiError(400,"All fields are required")
  }

  const existedUser=await User.findOne({
    $or:[{username},{email}]
  })//It searches the database for one user whose username matches OR whose email matches the given values.$or is a MongoDB operator It means:"Match documents where at least one of these conditions is true."

  if(existedUser){
    throw new ApiError(409,"User with email or username already exists")
  }

  //this files access is given by multer

  const avatarLocalPath=req.files?.avatar[0]?.path
  const coverImageLocalPath=req.files?.coverImage[0]?.path
  

  if(!avatarLocalPath){
    throw new ApiError(400,"Avatar file is requires")
  }

  const avatar = await uploadOnCloudinary(avatarLocalPath)

  const coverImage = await uploadOnCloudinary(coverImageLocalPath)//we await here intentionally because uploading takes time

  if(!avatar){
    throw new ApiError(400,"Avatar file is requires")
  }

  const user = await User.create({
    fullName,
    avatar: avatar.url,
    coverImage: coverImage?.url||"",//if there coverimage then fill otherwise leave it empty
    email,
    password,
    username:username.toLowerCase()
  })

  const createdUser=await User.findById(user._id).select(
    "-password -refreshtoken"
  )

  if(!createdUser){
    throw new ApiError(500,"Something went wrong while registering the user")
  }

  return res.status(201).json(new ApiResponse(true, "User registered", createdUser));
})



export {registerUser}