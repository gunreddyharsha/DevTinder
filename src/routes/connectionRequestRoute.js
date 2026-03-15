const express = require("express");
const { UserAuthentication } = require("../middleware/auth");
const User = require("../modals/user");
const connectionRoute = express.Router();
const connectionRequest = require("../modals/connectionRequest");

connectionRoute.post(
  "/connection/send/:status/:toUserId",
  UserAuthentication,
  async (req, res) => {
    try {
      const loginUser = req.user;
      const fromUserId = loginUser._id;
      const { status, toUserId } = req.params;
      const validStatus = ["ignored", "interested"];
      if (!validStatus.includes(status)) {
        throw new Error(status + " not valid ");
      }

      const toUserData = await User.findById(toUserId);

      if (!toUserData) {
        throw new Error(
          "the user which you are sending connection request is not  present ",
        );
      }
      if (fromUserId.toString() === toUserId.toString()) {
        throw new Error("You cannot send the connection to yourself");
      }
      const isConnectionRequestExist = await connectionRequest.findOne({
        $or: [
          { fromUserId, toUserId },
          { fromUserId: toUserId, toUserId: loginUser._id },
        ],
      });

      if (isConnectionRequestExist) {
        throw new Error("connection already there ");
      }

      const requestedata = new connectionRequest({
        fromUserId,
        toUserId,
        status,
      });

      await requestedata.save();
      res.json({
        message: "connection send Succssfully",
      });
    } catch (err) {
      res.status(400).json({
        message: err.message,
      });
    }
  },
);

connectionRoute.post(
  "/review/request/:status/:requestId",
  UserAuthentication,
  async (req, res) => {
    try {
      const loginUser = req.user;
      const { status, requestId } = req.params;
      console.log(status,requestId)
      const isStatusValid = ["accepted", "rejected"];
      if (!isStatusValid.includes(status)) {
        return res.status(400).json({ message: status + " is not valid" });
      }
      const connectionReq = await connectionRequest.findOne({
        _id: requestId,
        toUserId: loginUser._id,
        status: "interested",
      });
      if (!connectionReq) {
        return res.status(400).json({ message: "connection is not present" });
      }
      connectionReq.status = status;
      await connectionReq.save();

      return res.json({
        message: loginUser.firstName + " is " + status + " ",
        data: connectionReq,
      });
    } catch (err) {
      res.status(400).json({
        message: err.message,
      });
    }
  },
);
module.exports = {
  connectionRoute,
};
