import mongoose from "mongoose";

const msgSchema = mongoose.Schema(
  {
    roomId: {
      type: String,
      required: true,
    },
    msg: {
      type: String,
      required: true,
    },
    sender: {
      type: String,
      required: true,
    },
    edited: {
      type: Boolean,
    },
    imageInfo: {
      type: Boolean,
    },
    image: {
      type: String,
    },
  },
  { timestamps: true },
);

const Msg = new mongoose.model("Msg", msgSchema);

export default Msg;
