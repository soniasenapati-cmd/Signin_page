const express = require("express");
const app = express();

port = 7000;
const path = require("path");  
const cookieparser = require("cookie-parser");
const bcrypt = require("bcrypt");
const jsonwebtoken = require("jsonwebtoken");

const userModel = require("./model/user");
const { error } = require("console");

app.use(cookieparser());
app.set("view engine", "ejs");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
    res.send("Hii this is Sonu");
});

app.get("/signup", (req, res) => {
    res.render("signup");
});
    
app.get("/login", (req, res) => {
    res.render("login");
});

app.get("/home", (req, res) => {
    res.render("home");
});


app.get("/about", isLoggedIn, (req, res) => {
        res.render("about");
});


function isLoggedIn(req, res, next) { 
    if(req.cookies.token === "") res.redirect("/login");
    else{
        let data = jsonwebtoken.verify(req.cookies.token, "Babuni");
        req.user = data;
        next();
    }
};

app.post("/signup", async (req, res) => {
    console.log("Hello ,This is Soniya");
    let {name, email, password} = req.body;
    let user = await userModel.findOne({email});
    if (user) return res.send("User already exist");
    

    bcrypt.genSalt(10, (err, salt) => {
        bcrypt.hash(password, salt, async function (err, hash) {
            if (err) return res.status(500).send("hash");
            else {
                let user = await userModel.create({
                    name,
                    email,
                    password: hash,

                });
                
                let token = jsonwebtoken.sign({ email: email, userid: user._id }, 'Babuni');
                console.log(token);
                res.cookie("token", token);
                res.status(201).send(user);
                res.redirect("/login" ,)
            }

        });
    });



});


app.post("/login", async (req, res) => {
     console.log("hello!, i am Sonia");
     let {email, password} = req.body;
     let user = await userModel.findOne({email});
     if (!user) return res.send("Go for sign up");
    
    bcrypt.compare(password, user.password, function(err, result) { 
        if(result) {
             
            let token = jsonwebtoken.sign({email: user.email}, "Babuni");
            console.log(token);
            res.cookie("token", token);
            res.status(201).send(user);
            res.redirect("/home" ,)
        }

        else res.status(404).send("Something went wrong");

        
    });
 
});






app.listen(7000, () => {
    console.log(`Server is running on port ${port}`);
});