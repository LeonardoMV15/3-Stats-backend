const mongoose = require("mongoose");

const Schema = mongoose.Schema;


const forumSchema = new Schema(
  {
    title:String,
    text: String,
    image: {
        type: String,
        default: null
    },
    
  },
  {
    // this second object adds extra properties: `createdAt` and `updatedAt`    
    timestamps: true
  }
);

const Forum = mongoose.model("Forum", forumSchema);

module.exports = Forum;
