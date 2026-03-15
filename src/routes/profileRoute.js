const express = require("express");
const profileRoute = express.Router();
const { UserAuthentication } = require("../middleware/auth");
const { validationForUpdate } = require("../utils/validationForUpdate");
const User = require("../modals/user");
profileRoute.get("/profileview", UserAuthentication, async (req, res) => {
  try {
    const userData = req.user;
    res.json({ userData });
  } catch (err) {
    res.json({
      message: err.message,
    });
  }
});

//update the data
profileRoute.patch("/profile/edit", UserAuthentication, async (req, res) => {
  try {
    const loginUser = req.user;
    if (!validationForUpdate(req)) {
      return res.status(400).json({ message: "unable to update" });
    }

    Object.keys(req.body).forEach((each) => (loginUser[each] = req.body[each]));
    const updateUsr = new User(loginUser);
    await updateUsr.save();
    res.json({
      loginUser,
    });
  } catch (err) {
    res.json({
      message: err.message,
    });
  }
});
module.exports = {
  profileRoute,
};
