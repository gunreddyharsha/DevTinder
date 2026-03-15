const mongoose = require("mongoose");

const connectDB = async () => {
  await mongoose.connect(
    "mongodb+srv://Harsha:Td8nvXBaneI7zrma@cluster0.2hwwh7w.mongodb.net/devTinder",
  );
}; 
module.exports={connectDB}

