
const mongoose = require("mongoose");
const Schema = mongoose.Schema;


const workoutSchema = new Schema(
  {
    userId: {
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
    },
    madeShots:{
      type:Number
    },
     leftCornerTotal:{
      type:Number
    }, 
    leftCornerMade:{
      type:Number
    },
    leftWingTotal:{
      type:Number
    }, 
     leftWingMade:{
      type:Number
    }, 
    frontTotal:{
      type:Number
    },
     frontMade:{
      type:Number
    }, 
     rightWingTotal:{
      type:Number
    },
    rightWingMade:{
      type:Number
    },
     rightCornerTotal:{
      type:Number
    },
    rightCornerMade:{
      type:Number
    },
  },
  {
    // this second object adds extra properties: `createdAt` and `updatedAt`    
    timestamps: true
  }
);

const Workout = mongoose.model("Workout", workoutSchema);

module.exports = Workout;
