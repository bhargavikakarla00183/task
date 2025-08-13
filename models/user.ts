import mongoose, { Schema, Document } from "mongoose";
export interface IUser extends Document {
  username: string;
  email: string;
  password: string;

}
const userSchema: Schema<IUser> = new Schema<IUser>(
  {
    username: {
      type: String,required: true,minlength: 3,maxlength: 20,
    },
    email: {
      type: String,required: true,unique: true,match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    },
    password: {
      type: String,required: true,minlength: 6,
    },
  }
);

export default mongoose.model<IUser>("User", userSchema);