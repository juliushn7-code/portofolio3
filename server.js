const express = require("express");
const cors = require("cors");
const app = express();
const db = require("./models");

app.use(cors());
app.use(express.json());

// Route ambil semua proyek
app.get("/api/projects", async (req, res) => {
  const projects = await db.project.findAll({
    include: db.tech
  });
  res.json(projects);
});

db.sequelize.sync({ force: false }).then(() => {
  console.log("Database tersinkron!");
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server berjalan di port ${PORT}`);
});