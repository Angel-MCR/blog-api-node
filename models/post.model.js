const db = require("../config/db");

const Post = {
  create: (title, content) => {
    return db.query(
      "INSERT INTO posts (title, content) VALUES (?, ?)",
      [title, content]
    );
  },

  getAll: () => {
    return db.query("SELECT * FROM posts");
  },
};

module.exports = Post;