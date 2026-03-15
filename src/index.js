const express = require("express");
const cors=require("cors")
const { connectDB } = require("./config/database");
const app = express();
const cookieParser = require("cookie-parser");

const { authRouter } = require("./routes/authRoutes");
const { profileRoute } = require("./routes/profileRoute");
const { connectionRoute } = require("./routes/connectionRequestRoute");
const { userRoute } = require("./routes/userConnectionsRoute");

app.use(cookieParser());
app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);
// signup API

//PProfileView API
app.use("/", authRouter);
app.use("/", profileRoute);
app.use("/", connectionRoute);
app.use("/", userRoute);
connectDB()
  .then(() => {
    console.log("database connected Successfully");
    app.listen(9999, () => console.log("port connected Successfully"));
  })
  .catch(() => console.log("db is not connected "));
