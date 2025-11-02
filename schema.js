const mongoose=require('mongoose')
let conString=process.env.CON;
console.log(conString)
mongoose.connect(conString)
.then(()=>console.log("datadabase connection success"))
.catch((err)=>console.log("database connection failure",err))
const schema=mongoose.Schema({
    username:{
        type:String,
        required:true,
        trim:true,
        unique:true
    },
    password:{
        type:String,
        required:true,
        unique:true,
        trim:true

    },
    age:{
        type:Number,
        required:true,
        default:18,
        trim:true

    },
    college:{
        type:String,
        required:true,
        trim:true

    }
})
schema.index({username:1,password:1},{unique:true})
module.exports=mongoose.model('StudentsData',schema);