import connectDB from "../../lib/db";
import User from "../../lib/auth";

export default async function handler(req, res) {
  await connectDB();
  const { userId, reward } = req.body;
  const user = await User.findById(userId);
  user.balance += reward;
  user.completedTasks += 1;
  await user.save();
  res.json(user);
}