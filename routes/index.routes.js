const router = require("express").Router();

const authRouter = require("./auth.routes");
router.use("/auth", authRouter);

const workoutRouter =  require("./workout.routes");
router.use("/workouts",workoutRouter)

const forumRouter =  require("./forum.routes");
router.use("/forum",forumRouter)

const userRouter =  require("./users.routes");
router.use("/users", userRouter)

const uploadRoutes = require("./cloudinary.routes");
router.use("/upload", uploadRoutes);


module.exports = router;
