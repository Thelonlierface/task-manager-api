const jwt = require('jsonwebtoken');

function authorize(req, res, next) {
    const token = req.headers.authorization;
    if(!token) {
        return res.status(401).json("no authorization");
    }
    const parsedToken = token.substring(7);
    try {
        let authRes = jwt.verify(parsedToken, process.env.JWT_SECRET);
        req.user = authRes;
        next();
    } catch (error) {
        res.status(401).json("Invalid authorization");
    }
}

function canDelete(req, res, next) {
    if(req.user.allow_deletion) {
        next();
    }
    else {
        res.status(403).json("You do not have permission to delete.");
    }
}

module.exports = { authorize, canDelete };