import mongoose from 'mongoose'

const userSchema = new mongoose.Schema({
  name: String,
  email: {
    type: String,
    required: true,
    unique: true,
  },
  role: {
    type: String,
    enum:["admin","viewer"],
    default: "viewer",
  }
},{
    timestamps: true
});

export const User = mongoose.model("User",userSchema);

