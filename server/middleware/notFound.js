//the client requested a URL that doesn't exist
//without this, the it will show Express's default HTML
//adding a custom error is more helpful for the user

module.exports = (req, res, next) => {
    const err = new Error('Route not found: ${req.method} $req.originalUrl}');
    err.status = 404;
    next(err);
};