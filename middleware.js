module.exports.isLoggedIn = (req,res,next) =>{
    console.log(req.user);
    if(req.isAuthenticated()){
    req.flash("success","Horray! You are logged in!");
    return res.redirect("/login");
  }
    if(!req.isAuthenticated()){
    req.flash("error","you must be logged in to create new listing");
    return res.redirect("/login");
  }
  next();
}