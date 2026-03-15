const express = require("express");
const { UserAuthentication } = require("../middleware/auth");
const User = require("../modals/user");
const ConnectionRequest = require("../modals/connectionRequest");
const userRoute = express.Router();
userRoute.get(
  "/user/connections/review",
  UserAuthentication,
  async (req, res) => {
    try {
      const loginUser = req.user;

      const requestReceived = await ConnectionRequest.find({
        toUserId: loginUser._id,
        status: "interested",
      }).populate("fromUserId", "firstName lastName age skills photoUrl skills about gender ");

      res.json({
        message: "user requests are ",
        data: requestReceived,
      });
    } catch (err) {
      res.json({
        message: err.message,
      });
    }
  },
);
userRoute.get(
  "/user/totalConnections",
  UserAuthentication,
  async (req, res) => {
    try {
      const loginUser = req.user;
      const acceptedConnections = await ConnectionRequest.find({
        $or: [
          { status: "accepted", fromUserId: loginUser._id },
          { status: "accepted", toUserId: loginUser._id },
        ],
      })
        .populate("fromUserId", "firstName lastName age skills gender photoUrl about")
        .populate("toUserId", "firstName lastName age skills gender photoUrl about");

      const connectionsData = acceptedConnections.map((each) => {
        if (each.toUserId._id.toString() === loginUser._id.toString()) {
          return each.fromUserId;
        } else {
          return each.toUserId;
        }
      });
      res.json({
      
        data: connectionsData,
      });
    } catch (err) {
      res.json({
        message: err.message,
      });
    }
  },
);
userRoute.get("/feed", UserAuthentication, async (req, res) => {
  try {
    const loginUser = req.user;

    let skip = parseInt(req.query.skip) || 1;
    let limit = parseInt(req.query.limit) || 10;

    skip = (skip - 1) * limit;
    limit = limit > 50 ? 10 : limit;

    const userConnection = await ConnectionRequest.find({
      $or: [{ fromUserId: loginUser._id }, { toUserId: loginUser._id }],
    }).select("fromUserId toUserId");

    
    const notInTheFeedId = new Set();
    
    userConnection.forEach((each) => {
      notInTheFeedId.add(each.fromUserId.toString());
      notInTheFeedId.add(each.toUserId.toString());
    });

    const showOnFeed = await User.find({
      $and: [
        { _id: { $nin: Array.from(notInTheFeedId) } },
        { _id: { $ne: loginUser._id } },
      ],
    })
      .select("firstName lastName age skills about gender photoUrl")
      .skip(skip)
      .limit(limit);

    res.json({
      data: showOnFeed,
    });
  } catch (err) {
    res.json({
      message: err.message,
    });
  }
});
module.exports = { userRoute };
