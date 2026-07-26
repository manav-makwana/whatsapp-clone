import mongoose from "mongoose";

const userSchema = mongoose.Schema(
  {
    userName: {
      type: String,
      required: true,
      unique: true,
    },
    number: {
      type: Number,
      required: true,
      unique: true,
    },
  },
  { timestamps: true },
);

const User = new mongoose.model("User", userSchema);

export default User;
