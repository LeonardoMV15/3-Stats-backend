const router = require("express").Router();

const { verifyToken } = require("../middlewares/auth.middlewares")

const User = require ("../models/User.model")

router.get("/",  async (req, res) => {
      const user = await User.find();


 if (!user) {
    return res.status(404).json({ error: "users not founded" });
  }

    res.status(200).json(user);
})

router.patch("/me", verifyToken, async (req, res) => {
  const { image } = req.body;

  if (typeof image !== "string" || image.trim() === "") {
    return res.status(400).json({ error: "A valid image URL is required" });
  }

  const user = await User.findByIdAndUpdate(
    req.payload._id,
    { image },
    { new: true, runValidators: true }
  ).select("-password");

  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }

  res.status(200).json(user);
});


module.exports = router;
