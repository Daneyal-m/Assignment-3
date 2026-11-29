// tells passport how to log people in with Google and GitHub, and how to store the user in the session

const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const GitHubStrategy = require('passport-github2').Strategy;
const User = require('../models/user');

const baseUrl = process.env.BASE_URL || 'http://localhost:3000'; // sets the base URL for the application, used in the callback URLs for Google and GitHub authentication

passport.serializeUser((user, done) => done(null, user.id)); // tells passport to store the user ID in the session cookie, so it can be used to retrieve the user from the database.

// tells passport how to retrieve the user from the database using the ID stored in the session cookie.
// It finds the user by ID and passes it to the done callback, which makes it available as req.user in route handlers.

passport.deserializeUser(async (id, done) => { 
  try {
    done(null, await User.findById(id));
  } catch (err) {// If there is an error, it passes the error to the done callback.
    done(err);
  }
});

// finds a user by their Google or GitHub ID, and creates a new user if one doesn't exist. It returns the user object to be stored in the session.
async function findOrCreate(idField, profile) {
  let user = await User.findOne({ [idField]: profile.id });
  if (!user) {
    user = await User.create({
      [idField]: profile.id,
      displayName: profile.displayName || profile.username, // uses the display name from Google or the username from GitHub as the display name for the user
    });
  }
  return user;
}
// Google login: sets up the Google OAuth strategy for passport, using the client ID and secret from the environment variables, 
// and the callback URL for when Google redirects back to the application after authentication. 
// It uses the findOrCreate function to find or create a user in the database based on their Google ID.
passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: `${baseUrl}/auth/google/callback`
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        done(null, await findOrCreate('googleId', profile));
      } catch (err) {
        done(err);
      }
    }
  )
);

// GitHub login: sets up the GitHub OAuth strategy for passport, using the client ID and secret from the environment variables,
// and the callback URL for when GitHub redirects back to the application after authentication. 
// It uses the findOrCreate function to find or create a user in the database based on their GitHub ID.
passport.use(
  new GitHubStrategy(
    {
      clientID: process.env.GITHUB_CLIENT_ID,
      clientSecret: process.env.GITHUB_CLIENT_SECRET,
      callbackURL: `${baseUrl}/auth/github/callback`
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        done(null, await findOrCreate('githubId', profile));
      } catch (err) {
        done(err);
      }
    }
  )
);

module.exports = passport;