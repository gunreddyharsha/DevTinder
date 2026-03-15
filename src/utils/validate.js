const validator = require("validator");

const validateSignUpInfo = (req) => {
  const { firstName, lastName, email, password } = req.body;
  console.log(req.body);
  if (!firstName || !lastName || !email || !password) {
    throw new Error("All fields are required");
  } else if (!validator.isEmail(email)) {
    throw new Error("enter valid Email ");
  } else if (!validator.isStrongPassword(password)) {
    throw new Error("enter strong Password");
  }
};
module.exports = {
  validateSignUpInfo,
};
