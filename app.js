require('dotenv').config({path:'./model/.env'});
const express=require('express');
const session=require('express-session')
const passport=require('passport')
const routes=require('./controller/routes')
const MongoStore = require('connect-mongo');
const { default: mongoose } = require('mongoose');
const strategy=require('./controller/Strategy')
const app=express();
app.use(session({
    secret:"mysecret",
    resave:false,
    saveUninitialized:false,
    cookie:{
        maxAge:1000*60*3
    },
    store:MongoStore.create({
        client:mongoose.connection.getClient()
    })
}))
app.use(express.json())
app.use(passport.initialize())
app.use(passport.session())
app.use('/user',routes)
app.listen(9090,()=>{
    console.log('server started')
})  