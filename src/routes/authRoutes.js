const express = require("express");
const bcrypt = require("bcryptjs");
const authRouter = express.Router();
const User = require("../modals/user");
const jwtToken = require("jsonwebtoken");
const { validateSignUpInfo } = require("../utils/validate");

authRouter.post("/signup", async (req, res) => {
  const { firstName, lastName, email, password, age, skills, gender } =
    req.body;

  try {
    validateSignUpInfo(req);

    const hashPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      firstName,
      lastName,
      email,
      password: hashPassword,
      age,
      skills,
      gender,
    });

    const savedData = await newUser.save();
    const token = await jwtToken.sign({ _id: savedData._id }, "DevTinder", {
      expiresIn: "7d",
    });

    res.cookie("token", token, { expires: new Date(Date.now() + 8 * 3600000) });

    res.json({ message: "signupsuccessfull", userData: savedData });
  } catch (err) {
    res.status(400).json({
      message:err.message
    })
  }
});

//login API
authRouter.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const userData = await User.findOne({ email: email });

    if (!userData) {
      res.status(401).json({ message: "invalid Credentials" });
    }

    const isPasswordCorrect = await bcrypt.compare(password, userData.password);

    if (!isPasswordCorrect) {
      res.status(401).json({ message: "invalid Credentials" });
    }
    const token = await jwtToken.sign({ _id: userData._id }, "DevTinder", {
      expiresIn: "7d",
    });

    res.cookie("token", token, { expires: new Date(Date.now() + 8 * 3600000) });
    res.send(userData);
  } catch (err) {
    res.status(400).send("ERROR: " + err.message);
  }
});
authRouter.post("/logout", async (req, res) => {
  res.cookie("token", null, { expires: new Date(Date.now()) });
  //res.clearCookie();
  res.json({
    message: "logout Successfullly",
  });
});
module.exports = {
  authRouter,
};
