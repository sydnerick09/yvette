import connectDB from "../../lib/db";
import User from "../../lib/auth";
import bcrypt from "bcryptjs";

export default async function handler(req, res) {
  await connectDB();
  const { phone, password } = req.body;
  const user = await User.findOne({ phone });
  if (!user) return res.status(400).json({ error: "User not found" });
  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return res.status(400).json({ error: "Wrong password" });
  res.json(user);
}