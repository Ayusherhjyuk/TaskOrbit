import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import type { Session } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/route";
import dbConnect from "@/lib/mongodb";
import User from "@/models/User"; // you’ll create this next

// 🟢 GET — Fetch all users
export async function GET() {
  const session = (await getServerSession(authOptions)) as Session | null;

  if (!session?.user?.email) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  await dbConnect();

  const users = await User.find().select("name email role active -_id").sort({ createdAt: -1 });
  return NextResponse.json(users);
}

// 🟡 PATCH — Toggle user active state or role (optional enhancement)
export async function PATCH(req: Request) {
  const body = await req.json();
  const { email, active, role } = body;

  await dbConnect();
  const updatedUser = await User.findOneAndUpdate(
    { email },
    { ...(active !== undefined && { active }), ...(role && { role }) },
    { new: true }
  );

  return NextResponse.json(updatedUser);
}
