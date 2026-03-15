const validationForUpdate = (req) => {
  
    console.log(req.body);
    const validateKeys = ["age", "firstName", "lastName", "skills", "about","photoUrl","gender"];
    const isValid = Object.keys(req.body).every((each) =>
      validateKeys.includes(each),
    );
    return isValid
    
};
module.exports = {
  validationForUpdate,
};
