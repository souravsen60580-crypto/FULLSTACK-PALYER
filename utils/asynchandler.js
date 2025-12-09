const asyncHandler = (requestHandler)=>{
  return (req,res,next)=>{
    Promise.resolve(requestHandler(req,res,next)).catch((err)=>next(err))
  }
}

export {asyncHandler}


//we use higher order wrapper function that also can accept functions and pass functions as parameter
// const asyncHandler=(fn)=>async(req ,res ,next)=>{
//   try{
//     await fn(req, res, next)
//   }catch(error){
//     res.status(error.code||500).json({
//       success: false,
//       message: error.message
//     })
//   }
// }