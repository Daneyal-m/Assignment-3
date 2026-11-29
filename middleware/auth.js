// middleware function that checks if the user is authenticated before allowing access to certain routes. 
// If the user is authenticated, it calls the next middleware function. 
// If not, it redirects the user to the login page with a query parameter indicating that login is required.

exports.ensureAuth = (req, res, next) => { 
  if (req.isAuthenticated()) return next();
  res.redirect('/login?required=1'); 
};