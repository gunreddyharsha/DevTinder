const jwtToken = require("jsonwebtoken");
const User = require("../modals/user");
const UserAuthentication = async (req, res, next) => {
  try {
    const { token } = req.cookies;
    if (!token) {
      res.status(401).json({
        message:"please Login"
      })
    }
    const isTokenValid = await jwtToken.verify(token, "DevTinder");
    const { _id } = isTokenValid;
    const user = await User.findById(_id);
   
    if (!user) {
     res.status(401).json({
       message: "User not found",
     });
    }
    req.user = user;
    next();
  } catch (err) {
    res.json({
      message: err.message,
    });
  }
};
module.exports = {
  UserAuthentication,
};
