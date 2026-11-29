const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    googleId: { type: String, unique: true, sparse: true }, // a person logging in with google gets a unique google ID.
    githubId: { type: String, unique: true, sparse: true }, // a person logging in with GitHub gets a unique GitHub ID.
    displayName: { type: String, trim: true } // the name of the user, either from Google or GitHub.

  },
  { timestamps: true } // adds createdAt and updatedAt fields automatically
);

module.exports = mongoose.model('User', userSchema, 'users'); // stored in the "users" collection in MongoDB.