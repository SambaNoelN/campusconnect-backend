const jwt = require("jsonwebtoken");
const { token } = require("morgan");

module.exports = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!token) {
        return res.status(401).json({ error: "No token provided" });
     