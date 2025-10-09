import mongoose from "mongoose";

const TodoSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true },
    title: { type: String, required: true },
    description: { type: String },
    dueDate: { type: String, required: true },
    status: {
      type: String,
      enum: ["Upcoming", "Completed"],
      default: "Upcoming",
    },
  },
  { timestamps: true }
);

// ✅ TypeScript-friendly workaround to avoid “union too complex”
// (Same pattern as your User model)
const Todo =
  (mongoose.models.Todo as mongoose.Model<any>) ||
  (mongoose.model as any)("Todo", TodoSchema);

export default Todo;
