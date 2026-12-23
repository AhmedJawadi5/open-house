const User = require("../models/user");
const bcrypt = require("bcrypt");
const Listing = require('../models/listing')



let home = (req,res) => {
    res.render("home.ejs");
};

const showSignUpForm = (req,res) => {
    res.render("auth/sign-up.ejs");
};

const signUp = async (req,res) => {
    console.log(req.body);
    
    //Validation for username
    const userInDatabase = await User.findOne( {username: req.body.username} );
    if (userInDatabase  !== null)
        // return res.send('Username already taken')
        return res.render("error.ejs", {
            message: "username already taken" , 
        });
    //Validation for password and confirmPassword
    if (req.body.password !== req.body.confirmPassword)
        // return res.send("The 'confirm password' does not matches the 'password'");
        return res.render("error.ejs", {
            message: "passwords must match" , 
        });

    //Hashing the password
    const hashedPassword = bcrypt.hashSync(req.body.password, 10);
    req.body.password = hashedPassword;

    const createdUser = await User.create(req.body);
    
    req.session.user = {
        username: createdUser.username , 
        _id: createdUser._id , 
    }

    req.session.save( () => {
        res.redirect("/");
    });
};

const showSignInForm = (req,res) => {
    res.render("auth/sign-in.ejs");
};

const signIn = async (req,res) => {
    //----Step 1: to get the user in database
    const userInDatabase = await User.findOne( {username: req.body.username} );
    //if user not found in database, then not exist
    if (!userInDatabase) {
        // return res.send("login failed! Please try again.")
        return res.render("error.ejs", {
            message: "Login failed. Please try again" , 
        });
    }

    //----There is a user, So time to check their passwrod with bcrypt
    const validPassword =  bcrypt.compareSync(req.body.password, userInDatabase.password);
    if (!validPassword) {
        // return res.send("Login failed! Please try again.");
        return res.render("error.ejs", {
            message: "Login failed. Please try again" , 
        });
    }

    // There is a user AND they had the correct password.
    //      time to make a session!
    // Avoid storing the password, even in hashed format,
    //      in the session
    // If there is other data you want to save 
    //      to `req.session.user`, do so here!
    req.session.user = {
        username: userInDatabase.username , 
        _id: userInDatabase._id , 
    }

    req.session.save( () => {
        res.redirect("/");
    });
};

const signOut = (req,res) => {
    req.session.destroy();
    res.redirect("/");
};

const showDashboard = async (req,res) => {
    const favoriteListings = await Listing.find({ favoritedByUsers: req.session.user._id })
    res.render('dashboard.ejs', { favoriteListings: favoriteListings })
};

const notFoundPage = (req,res) => {
    res.render("error.ejs", {
        message: "404 Page Not Found" , 
    });
}

module.exports = {
    home , 
    showSignUpForm , 
    signUp , 
    showSignInForm , 
    signIn ,
    signOut , 
    showDashboard ,
    notFoundPage ,   
};