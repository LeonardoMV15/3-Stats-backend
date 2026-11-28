const router = require("express").Router();

const { verifyToken } = require("../middlewares/auth.middlewares")

const Workout = require ("../models/Workout.model")

router.get("/",  async (req, res) => {
      const workout = await Workout.find();


 if (!workout) {
    return res.status(404).json({ error: "Workout not found" });
  }

    res.status(200).json(workout);
})

router.get("/:workoutId",verifyToken, async (req, res) => {
  const workoutId = req.params.workoutId;

  const workout = await Workout.findById(workoutId)

  if (!workout) {
    return res.status(404).json({ error: "workout not found" });
  }

  res.status(200).json(workout);
});

router.post("/post", async(req,res) => {

const userId = req.payload._id

const newWorkout = {
    userId:userId,
    title: req.bosy.title,
    description: req.bosy.description,
    duration: req.body,duration,
    shoutsCount: req.body.shoutsCount,
    image:req.body.image

}

const workout = await Workout.create(newWorkout);
  res.status(201).json(workout);


} )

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
