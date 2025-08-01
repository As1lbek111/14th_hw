const jwt = require("jsonwebtoken");
const { secretKey } = require("../routes/user");

function auth(req, res, next) {
  let token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ message: "Token not found" });
  try {
    jwt.verify(token, secretKey);
    next();
  } catch (e) {
    res.status(401).json({ message: "Invalid token" });
  }
}

module.exports = auth;