const express = require("express");
const dotenv = require("dotenv");

dotenv.config();

const app = express();

app.use(express.json());

// rutas
const postRoutes = require("./routes/post.routes");
app.use("/", postRoutes);

app.get("/", (req, res) => {
  res.json({ message: "API Blog funcionando 🚀" });
});

app.listen(process.env.PORT, () => {
  console.log(`Servidor en http://localhost:${process.env.PORT}`);
});