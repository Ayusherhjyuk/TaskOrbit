import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import type { Session } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/route";
import dbConnect from "@/lib/mongodb";
import Todo from "@/models/Todo";

// 🟢 GET — Fetch user-specific todos
export async function GET() {
  const session = (await getServerSession(authOptions)) as Session | null;
  if (!session?.user?.email) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  await dbConnect();
  const todos = await Todo.find({ userId: session.user.email }).sort({ createdAt: -1 });
  return NextResponse.json(todos);
}

// 🟢 POST — Add new todo
export async function POST(req: Request) {
  const session = (await getServerSession(authOptions)) as Session | null;
  if (!session?.user?.email) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  await dbConnect();
  const body = await req.json();

  const todo = await Todo.create({
    userId: session.user.email,
    title: body.title,
    description: body.description,
    dueDate: body.dueDate,
    status: body.status || "Upcoming",
  });

  return NextResponse.json(todo);
}
