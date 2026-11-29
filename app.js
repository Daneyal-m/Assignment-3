//main entry point of the application
//sets up Express, sessions, google/GitHub authentication, routes, and starts the server

require('dotenv').config();
require('./config/passport'); // loads passport configuration

const path = require('path');
const express = require('express');
const app = express();

const connectDB = require('./config/db');
const methodOverride = require('method-override'); // lets HTML forms use PUT and DELETE methods

const session = require('express-session'); // remembers who is logged in between requests
const passport = require('passport'); // handels authentication and authorization
const MongoStore = require('connect-mongo').default || require('connect-mongo'); //connects session to MongoDB


app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(express.urlencoded({ extended:false })); 
app.use(methodOverride('_method')); //allows forms to send PUT and DELETE requests by using a hidden input field named _method
app.use(express.static(path.join(__dirname, 'public'))); // serves static files from the public directory

app.use('/bootstrap', express.static(path.join(__dirname, 'node_modules/bootstrap/dist')));
app.use('/fontawesome', express.static(path.join(__dirname, 'node_modules/@fortawesome/fontawesome-free')));


app.set('trust proxy', 1); // trust first proxy

app.use( // stores the login in a session cookie and keeps the user logged in between requests, with data stored in MongoD.
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({ mongoUrl: process.env.MONGODB_URI }),
    cookie: {
      maxAge: 1000 * 60 * 60 * 24 * 7, // stay loggeed in for 7 days
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production' 
    }
  })
);

// passport reads the session on every request and adds the user object to req.user if the user is logged in. It also provides methods for logging in and out.
app.use(passport.initialize());
app.use(passport.session());

app.use((req, res, next) => { // makes the user object available in all views, so you can check if a user is logged in and access their information
  res.locals.user = req.user || null;
  next();
});

app.use('/', require('./routes/auth')); // handles authentication routes (login, logout, callback)

const taskController = require('./controllers/taskController'); // loads the items for the list on the page and renders the home page
app.get('/', taskController.home);

app.use('/tasks', require('./routes/tasks')); // handles task routes (create, read, update, delete)

const PORT = process.env.PORT || 3000; // sets the port to the value in the environment variable PORT or 3000 as default
connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
});