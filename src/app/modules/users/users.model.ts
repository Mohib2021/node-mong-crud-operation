import mongoose, { Schema } from "mongoose";
import { IUsers } from "./users.interface";

const usersSchema = new Schema<IUsers>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, default: "user" },
});

const UserModel = mongoose.model<IUsers>("allUsers", usersSchema);

export default UserModel;
