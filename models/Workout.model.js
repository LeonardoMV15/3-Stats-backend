
const mongoose = require("mongoose");
const Schema = mongoose.Schema;


const workoutSchema = new Schema(
  {
    user_id: {
  type: Schema.Types.ObjectId,
  ref: "User",
  required: true
},
    title:{
      type:String,
      required: true, 
    } ,
    description:String,
    duration:Number,
    visibility:{
      type:Boolean,
      default:true
    },
    image:{
        type:String,
        default:null
    },
    shoutsCount:{
      type:Number
    }
  },
  {
    // this second object adds extra properties: `createdAt` and `updatedAt`    
    timestamps: true
  }
);

const Workout = mongoose.model("Workout", workoutSchema);

module.exports = Workout;
