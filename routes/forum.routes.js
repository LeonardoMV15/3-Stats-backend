const router = require("express").Router();

const { verifyToken, verifyAdmin } = require("../middlewares/auth.middlewares")


const Forum = require ("../models/Forum.model")

router.get("/",  async (req, res) => {
      const forum = await Forum.find();


 if (!forum) {
    return res.status(404).json({ error: "Forum not found" });
  }

    res.status(200).json(forum);
})

router.get("/:forumId", async (req, res) => {
  const forumId = req.params.forumId;

  const forum = await Forum.findById(forumId)

  if (!forum) {
    return res.status(404).json({ error: "Forum not found" });
  }

  res.status(200).json(forum);
});

router.post("/post", async(req,res) => {

const newForum = {
    title: req.body.title,
    text: req.body.text,
    image:req.body.image

}

const forum = await Forum.create(newForum);
  res.status(201).json(forum);


} )

router.put("/:forumId", async (req, res) => {
  const forum = await Forum.findByIdAndUpdate(
    req.params.forumId,
    req.body,
    {
      new: true,
      runValidators: true,
    },
  );

  if (!forum) {
    res.status(404).json({ message: "No forum was found with that ID" });
  } else {
    res.status(200).json(student);
  }
});

router.delete("/:forumId", async (req, res) => {
  const forum = await Forum.findByIdAndDelete(req.params.forumId);

  if (!forum) {
    res.status(404).json({ message: "No forum was found with that ID" });
  } else {
    res.sendStatus(204);
  }
});

module.exports = router;
