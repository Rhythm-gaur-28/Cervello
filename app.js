require("dotenv").config();
const express = require('express');//it ia a framework for building web applications in Node.js
const path = require('path');//
const mongoose = require("mongoose");//Imports Mongoose, a library that provides a schema-based solution to model and interact with MongoDB databases.
const morgan = require("morgan")//logs http requests in the console
const cors = require("cors");//controls which websites can access resources from your server
const session = require('express-session');//allows u to create and manage sessions 

const app = express();

  
mongoose.set("bufferCommands", false);

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch(err => {
    console.error("MongoDB connection error:", err);
  });
  
app.use(session({
    secret: 'your_secret_key', // use a strong secret in production
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false } // set to true if using HTTPS
}));

app.use((req, res, next) => {
    res.locals.userId = req.session.userId;//let's ejs templates access the userId
    next();
});

app.use(morgan("dev"))
app.use(cors())

const publicDirectory = path.join(__dirname, './public');
app.use(express.static(publicDirectory));



// This is used to ensure that you can grab the data from any form
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Set EJS as the view engine
app.set("view engine", "ejs");

// Optional: ensure views path is correct
app.set("views", path.join(__dirname, "views"));

// Define routes
app.use('/', require('./routes/pages'));
app.use('/auth', require('./routes/auth'));

// Error-handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('Something went wrong!');
});

app.listen(4000, () => {
    console.log("Server is running on Port 4000");
});