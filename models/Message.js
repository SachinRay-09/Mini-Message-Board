import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
  {
    text: { type: String, required: true },
    user: { type: String, default: "Anonymous" },
    added: { type: Date, default: Date.now },
  },
  { timestamps: true },
);

export default mongoose.model("Message", messageSchema);
