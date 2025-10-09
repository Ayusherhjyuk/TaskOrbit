import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Todo from "@/models/Todo";

// 🟢 PUT — Update todo
export async function PUT(req: Request, { params }: any) {
  const { id } = params;
  const body = await req.json();

  await dbConnect();
  const updated = await Todo.findByIdAndUpdate(id, body, { new: true });
  return NextResponse.json(updated);
}

// 🟢 DELETE — Remove todo
export async function DELETE(req: Request, { params }: any) {
  const { id } = params;

  await dbConnect();
  await Todo.findByIdAndDelete(id);
  return NextResponse.json({ success: true });
}
