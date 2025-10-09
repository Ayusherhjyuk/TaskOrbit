import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: false },
    role: { type: String, enum: ["user", "superuser"], default: "user" },
    avatar: { type: String },
  },
  { timestamps: true }
);

// ✅ TypeScript-friendly workaround to avoid “union too complex”
// Explicitly cast mongoose.model to any — this is safe in schema definition context.
const User = (mongoose.models.User as mongoose.Model<any>) || (mongoose.model as any)("User", UserSchema);

export default User;
