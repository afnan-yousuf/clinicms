import { cookies } from "next/headers";
import { verifyToken } from "@/lib/jwt";
import connectDB from "@/lib/db";
import User from "@/models/User";

export async function getCurrentUser() {
  const cookieStore = await cookies();

  const token = cookieStore.get("token")?.value;

  const session = await verifyToken(token);

  if (!session) {
    return null;
  }

  await connectDB();

  const user = await User.findById(
    session.userId
  ).select("name email role").lean();

  return user;
}