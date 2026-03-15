const mongoose = require("mongoose");
const connectionRequestSehema = new mongoose.Schema(
  {
    fromUserId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref:"User"
    },
    toUserId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref:"User"
    },
    status: {
      type: "String",
      enum: ["ignored", "interested", "accepted", "rejected"],
      message: `{VALUE} is not supported`,
      required: true,
    },
  },
  { timestamps: true },
);
const connectionSchemaModel = new mongoose.model(
  "connectionRequest",
  connectionRequestSehema,
);
module.exports = connectionSchemaModel;
