const router = require("express").Router();

const { verifyToken } = require("../middlewares/auth.middlewares")

const Workout = require("../models/Workout.model")

router.get("/", async (req, res) => {
  const workout = await Workout.find()
    .populate("userId");;


  if (!workout) {
    return res.status(404).json({ error: "Workout not found" });
  }

  res.status(200).json(workout);
})
router.get("/all", verifyToken, async (req, res) => {
  const workout = await Workout.find({
    userId: req.payload._id,
  })
    .sort({ createdAt: -1 })
    ;



  if (!workout) {
    return res.status(404).json({ error: "Workout not found" });
  }

  res.status(200).json(workout);
})

router.get("/:workoutId", verifyToken, async (req, res) => {
  const workoutId = req.params.workoutId;

  const workout = await Workout.findById(workoutId)

  if (!workout) {
    return res.status(404).json({ error: "workout not found" });
  }

  res.status(200).json(workout);
});


router.get("/user/:userId", async (req, res) => {

  const user_Id = req.params.userId

  const workout = await Workout.find({ userId: user_Id });


  if (!workout) {
    return res.status(404).json({ error: "Workout not found" });
  }

  res.status(200).json(workout);
})

router.post("/post", verifyToken, async (req, res) => {

  const userId = req.payload._id
  console.log(req.payload)

  const newWorkout = {
    userId: userId,
    title: req.body.title,
    description: req.body.description,
    duration: req.body.duration,
    shoutsCount: req.body.shoutsCount,
    madeShots: req.body.madeShots,
    leftCornerTotal: req.body.leftCornerTotal,
        leftCornerMade: req.body.leftCornerMade,

    leftWingTotal: req.body.leftWingTotal,
        leftWingMade: req.body.leftWingMade,
    frontTotal: req.body.frontTotal,
    frontMade: req.body.frontMade,

    rightWingTotal: req.body.rightWingTotal,
    rightWingMade: req.body.rightWingMade,

    rightCornerTotal: req.body.rightCornerTotal,
    rightCornerMade: req.body.rightCornerMade,

    image: req.body.image

  }

  const workout = await Workout.create(newWorkout);
  res.status(201).json(workout);


})

router.put("/:workoutId", async (req, res) => {
  const workout = await Workout.findByIdAndUpdate(
    req.params.workoutId,
    req.body,
    {
      new: true,
      runValidators: true,
    },
  );

  if (!workout) {
    res.status(404).json({ message: "No forum was found with that ID" });
  } else {
    res.status(200).json(workout);
  }
});

router.delete("/:workoutId", async (req, res) => {
  const workout = await Workout.findByIdAndDelete(req.params.workoutId);

  if (!workout) {
    res.status(404).json({ message: "No workout was found with that ID" });
  } else {
    res.sendStatus(204);
  }
});

module.exports = router;
