module.exports.isLoggedIn = (req,res,next) =>{
  console.log(req);
  console.log(req.path+".."+req.originalUrl);
    console.log("User: "+req.user);
    if(!req.isAuthenticated()){
      req.session.redirectUrl=req.originalUrl  || "/listings";
    req.flash("error","you must be logged in to create new listing");
    return res.redirect("/login");
  }
  next();
}