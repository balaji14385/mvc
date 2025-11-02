const database=require('../model/schema');
const encrypt=require('../model/passwordhash')
exports.home=(req,res)=>{
res.send("welcome")
}
exports.login= (req,res)=>{
    if(req.user)
      return res.status(200).send("successfully logged in")
    return res.status(404).send("login is failure")
}
exports.addStudent=async(req,res)=>{
   try{
    req.body.password=await encrypt.hash(req.body.password)
    let user=await database.create(req.body)
     return res.status(201).json({
        "messege":"success",
         user
     })
   }catch(err){
       res.status(404).json(
        {"message":"faliure",
        "error":err.message })
   }
}
exports.data=async(req,res)=>{
    try{
       let users=await database.find();
       res.status(200).send({
        "message":"success",
        users
       })
    }catch(err)
    {
         res.status(404).json({
            "message":"failure",
            "error":err.message
         })
    }
}
exports.studentDelete=async(req,res)=>{
try{
   let userFind=await database.findOneAndDelete({username:req.params.name.toLowerCase()})
   if(!userFind)
   {
    return res.status(404).json({"message":"failure",
        "error":"user not found"
    })
   }
   return res.status(200).send({"message":"success",
    "data":"user is deleted",
    user:userFind
   })
}
catch(err)
{
    res.status(404).json({"message":"failure",
        "error":err.message
    })
}
}
exports.studentUpdate=async(req,res)=>{
try{
   let userFind=await database.findOneAndUpdate({username:req.params.name.toLowerCase()},req.body,{new:true,runValidators:true})
   if(!userFind)
   {
    return res.status(404).json({"message":"failure",
        "error":"user not found"
    })
   }
   return res.status(200).send({"message":"success",
    "data":"user is successfully updated",
    user:userFind
   })
}
catch(err)
{
    res.status(404).json({"message":"failure",
        "error":err.message
    })
}
}
exports.logout=(req,res,next)=>{
   if(req.isAuthenticated())
   {
    req.logout((err)=>{
        return next(err);
    })
   return res.status(200).send("successfully logout")
   }
   return res.status(401).send("Actually you are not logged in ")
} 