
const mongoose = require("mongoose");

const Schema = mongoose.Schema;


const userSchema = new Schema(
  {
    email: {
      type: String,
      required: [true, 'Email is required.'],
      unique: true,
      lowercase: true,
      trim: true
    },

    username: String,
    image: {
      type: String,
      default: null
    },
    role: {
      type: String,
      enum: ["user", "admin" , "coach"],
      default: "user"
    },
    password: {
      type: String,
      required: [true, 'Password is required.']
    }
   

  },
  {
    // this second object adds extra properties: `createdAt` and `updatedAt`    
    timestamps: true
  }
);

const User = mongoose.model("User", userSchema);

module.exports = User;
