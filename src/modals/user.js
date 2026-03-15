const mongoose = require("mongoose");

const UserScehema = mongoose.Schema(
  {
    firstName: {
      type: String,
    },
    lastName: {
      type: String,
    },
    email: {
      type: String,
      unique: true,
      required: true,
      trim: true,
    },
    password: {
      type: String,
    },
    age: {
      type: Number,
    },
    skills: {
      type: [String],
    },
    about: {
      type: String,
    },
    gender: {
      type: String,
    },
    photoUrl: {
      type: String,
      default:
        "https://tse2.mm.bing.net/th/id/OIP.svSxRO1pZnNQljHQSXT9pAHaHa?pid=Api&P=0&h=180",
    },
  },
  { timestamps: true },
);
module.exports = mongoose.model("User", UserScehema);
