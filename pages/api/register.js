import connectDB from "../../lib/db";
import User from "../../lib/auth";
import bcrypt from "bcryptjs";

export default async function handler(req, res) {
  await connectDB();
  const { username, phone, password, county } = req.body;
  const hashed = await bcrypt.hash(password, 10);
  await User.create({ username, phone, county, password: hashed });
  res.json({ success: true });
}