import { Schema, model } from "mongoose";


const userSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String },
    picture : {
      type: String,
      default : "https://px.pixxo.io/test/user.png"
    }
  },
  { timestamps: true }
)

const userModel = model("User", userSchema);

export default userModel;