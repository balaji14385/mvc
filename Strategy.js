const passportLocal = require('passport-local').Strategy
const passport = require('passport')
const database = require('../model/schema');
const encrypt=require('../model/passwordhash')
const localStrategy = new passportLocal(async (username, password, done) => {
   try {
      let user = await database.findOne({username});
      if (!user)
         return done(null, false);
      let match=await encrypt.test(password,user.password)
      if (!match)
         return done(null, false);
      return done(null, user);
   }
   catch (err) {
      done(err, null)
   }
})
passport.use(localStrategy);
passport.serializeUser((user, done) => {
   done(null, user.username)
})
passport.deserializeUser(async (username, done) => {
   try {
      let user = await database.findOne({username});
      if (!user)
         return done(null, false);
      return done(null,user)
   }
   catch (err) {
      done(err, null)
   }
})
module.exports=passport