const express=require('express');
const passport=require('passport')
const handler=require('./routehandler')
const router=express.Router();
function isAuthenticated(req,res,next)
{
  if(req.isAuthenticated())
    return next()
  res.status(401).send("please log in")
}
router.get('/',isAuthenticated,handler.home)
router.post('/login',passport.authenticate("local"),handler.login)
router.post('/addStudent',isAuthenticated,handler.addStudent)
router.get('/data',isAuthenticated,handler.data)
router.delete('/studentDelete/:name',isAuthenticated,handler.studentDelete)
router.patch('/studentDataUpdate/:name',isAuthenticated,handler.studentUpdate)
router.get('/logout',handler.logout)
module.exports=router