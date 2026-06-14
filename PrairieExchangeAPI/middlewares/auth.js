const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");

dotenv.config();
const key = process.env.JWT;

const requireAuth = (req, res, next) => {
  const token = req.headers.auth;

  // check if json web token exists and is verified
  if (token) {
    jwt.verify(token, key, (err, decodedToken) => {
      if (err) {
        res.status(402).json({
          success: false,
          data: "Not Authorized to view this page",
        });
      } else {
        next();
      }
    });
  } else {
    res.status(402).json({
      success: false,
      data: "Not Authorized to view this pages",
    });
  }
};

module.exports = { requireAuth };
