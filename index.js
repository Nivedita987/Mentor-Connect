const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const port = 3018;

const app = express();
app.use(express.static(__dirname));
app.use(express.urlencoded({ extended: true }));

mongoose.connect('mongodb://localhost:27017/mentors',);
const db = mongoose.connection;
db.once('open', () => {
    console.log("MongoDB Connection successful");
});

// Define Schemas and Models
const userLoginSchema = new mongoose.Schema({
    email: String,
    password: String
});

const userSignupSchema = new mongoose.Schema({
    username: String,
    pass: String,
    confpass: String
});

const UserLogin = mongoose.model("UserLogin", userLoginSchema);
const UserSignup = mongoose.model("UserSignup", userSignupSchema);

// Routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'signup.html'));
});

// Login Route with Validation
app.post('/login', async (req, res) => {
    const { email, password } = req.body;

    // Check if user exists in the signup database
    const existingUser = await UserSignup.findOne({ username: email });
    if (!existingUser) {
        // User is not signed up
        return res.send("User not found. Please sign up first.");
    }

    // Optional: Check if passwords match (ensure password fields match)
    if (existingUser.pass !== password) {
        return res.send("Incorrect password.");
    }

    // Save to login database if required
    const user = new UserLogin({ email, password });
    await user.save();
    console.log(user);
    res.send("Login Successful!!!");
});

// Signup Route
app.post('/signup', async (req, res) => {
    const { username, pass, confpass } = req.body;

    // Check if passwords match
    if (pass !== confpass) {
        return res.send("Passwords do not match.");
    }

    // Check if user already exists
    const existingUser = await UserSignup.findOne({ username });
    if (existingUser) {
        return res.send("User already exists. Please log in.");
    }

    // Save new user to signup database
    const user = new UserSignup({ username, pass, confpass });
    await user.save();
    console.log(user);
    res.send("Signup Successful!!!");
});

app.listen(port, () => {
    console.log("Server started on port " + port);
});

