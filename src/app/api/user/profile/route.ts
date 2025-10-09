import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { authOptions } from "../../auth/[...nextauth]/route";

import dbConnect from "@/lib/mongodb";
import User from "@/models/User";
import Todo from "@/models/Todo";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  await dbConnect();

  const user = await User.findOne({ email: session.user.email });
  const todos = await Todo.find({ userId: session.user.email });

  const todosCount = todos.length;
  const upcomingCount = todos.filter((t) => t.status === "Upcoming").length;
  const completedCount = todos.filter((t) => t.status === "Completed").length;

  return NextResponse.json({
    name: user?.name || session.user.name,
    email: user?.email,
    role: user?.role || "User",
    image: user?.image || session.user.image,
    createdAt: user?.createdAt,
    todosCount,
    upcomingCount,
    completedCount,
  });
}
