import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  username: String,
  phone: String,
  county: String,
  password: String,
  balance: { type: Number, default: 5 },
  completedTasks: { type: Number, default: 0 },
  upgraded: { type: Boolean, default: false }
});

export default mongoose.models.User ||
  mongoose.model("User", userSchema);