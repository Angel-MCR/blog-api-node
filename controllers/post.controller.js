const Post = require("../models/post.model");
const Joi = require("joi");

// VALIDACIÓN
const schema = Joi.object({
  title: Joi.string().min(1).required(),
  content: Joi.string().min(10).required(),
});

// POST
exports.createPost = async (req, res) => {
  try {
    const { error } = schema.validate(req.body);

    if (error) {
      return res.status(400).json({
        message: error.details[0].message,
      });
    }

    const { title, content } = req.body;

    await Post.create(title, content);

    res.status(201).json({
      message: "Post creado correctamente",
    });

  } catch (err) {
    res.status(500).json({ message: "Error del servidor" });
  }
};

// GET
exports.getPosts = async (req, res) => {
  try {
    const [rows] = await Post.getAll();
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: "Error del servidor" });
  }
};