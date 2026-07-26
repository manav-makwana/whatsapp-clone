import mongoose, { Schema } from "mongoose";

const groupSchema = mongoose.Schema(
  {
    groupName: {
      type: String,
    },
    members: [
      {
        type: Schema.Types.ObjectId,
        ref: "User",
      },
    ],
  },
  { timestamps: true },
);

const Group = new mongoose.model("Group", groupSchema);

export default Group;
