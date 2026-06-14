const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");
const { User, Admins } = require("../models");

dotenv.config();
const key = process.env.JWT;

const currentUser = (req, res, next) => {
  const token = req.headers.auth;

  // check if json web token exists and is verified
  if (token) {
    jwt.verify(token, key, async (err, decodedToken) => {
      if (err) {
        res.status(400).json({
          success: false,
          data: err.message,
        });
      } else {
        if (decodedToken.userId) {
          req.user = await User.findOne({
            where: { userId: decodedToken.userId },
            include: { all: true },
          });
          if (req.user) next();
          else
            res.status(402).json({
              success: false,
              data: "Not authorized to access this route, wrong user",
            });
        } else {
          req.admin = await Admins.findOne({
            where: { adminId: decodedToken.adminId },
          });
          if (req.admin) next();
          else
            res.status(402).json({
              success: false,
              data: "Not authorized to access this route, wrong admin",
            });
        }
      }
    });
  } else {
    res.status(402).json({
      success: false,
      data: "Not authorized to access this route",
    });
  }
};

module.exports = { currentUser };
