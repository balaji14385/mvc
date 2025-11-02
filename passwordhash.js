const bcrypt=require('bcrypt');
exports.hash=async(password)=>{
 try{
   let hashpass=await bcrypt.hash(password,10)
  return hashpass
 }
 catch(err)
 {
  console.log(err.message)
 }
}
exports.test=async(plainText,hashedText)=>{
 try{
  return await bcrypt.compare(plainText,hashedText)
 }
 catch(err)
 {
  console.log(err.message)
 }
}