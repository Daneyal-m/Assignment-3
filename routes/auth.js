// login and logout routes for Google and GitHub authentication using Passport.js.

const express = require('express');
const passport = require('passport');
const router = express.Router();

router.get('/login', (req, res) => { // renders the login page. If the user is already logged in, it redirects them to the tasks page.
  if (req.isAuthenticated()) return res.redirect('/tasks'); 
  res.render('auth/login', { title: 'Login', required: req.query.required });
});

router.get('/auth/google', passport.authenticate('google', { scope: ['profile', 'email'] })); //send the user to Google's login page and ask for profile and email.

router.get( // Google sends the user back, Passport finishes the login. on success, redirect to /tasks. On failure, redirect to /login.
  '/auth/google/callback',
  passport.authenticate('google', { failureRedirect: '/login' }),
  (req, res) => res.redirect('/tasks')
);

router.get('/auth/github', passport.authenticate('github', { scope: ['user:email'] })); //send the user to GitHub's login page and ask for their email.
router.get( // GitHub sends the user back, Passport finishes the login. on success, redirect to /tasks. On failure, redirect to /login.
  '/auth/github/callback',
  passport.authenticate('github', { failureRedirect: '/login' }),
  (req, res) => res.redirect('/tasks')
);

router.post('/logout', (req, res, next) => { // logs the user out and redirects to the home page. If there is an error, it passes the error to the next middleware function.
  req.logout((err) => {
    if (err) return next(err);
    res.redirect('/');
  });
});

module.exports = router;