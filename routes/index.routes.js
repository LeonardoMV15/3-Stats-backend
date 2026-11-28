const router = require("express").Router();

const authRouter = require("./auth.routes");
router.use("/auth", authRouter);

const workoutRouter =  require("./workout.routes");
router.use("/workouts",workoutRouter)

const forumRouter =  require("./forum.routes");
router.use("/forum",forumRouter)

module.exports = router;
