const express = require("express");
const app = express();
const users = require("./Routes/user.js");
const posts = require("./Routes/post.js");
const session = require("express-session");
const flash = require("connect-flash");

const sessionOptions = {
    secret: "mysupersecretstring",
    resave: false,
    saveUninitialized: true
};

app.use(session(sessionOptions));
app.use(flash());

app.use((req,res,next) =>{
    res.locals.successMsg = req.flash("success");
    res.locals.errorMsg = req.flash("error");
    next();
});

app.get("/register", (req, res) => {
    let { name = "anonymous" } = req.query;
    req.session.name = name;
    if(name=="anonymous"){
        req.flash("error", "user registration failed!");
    }else{
        req.flash("success", "user registered successfully!");
    }
    res.redirect("/hello");
});

app.get("/hello", (req, res) => {
    res.render("page.ejs", { name: req.session.name });
});

// app.get("/test", (req, res) => {
//     res.send("test succesful!");
// });

// app.get("/reqcount", (req,res) =>{
//     if (req.session.count) {
//         req.session.count++;
//     } else {
//         req.session.count = 1;
//     }
//     res.send(`Your have logged ${req.session.count} times`);
// });

// app.get("/",(req,res) =>{
//     res.send("Hi, I am root!");
// });

// // app.use("/users",users);
// // app.use("/posts",posts);

app.listen(8000, (req, res) => {
    console.log(`The server is listening on ${8000}`);
});