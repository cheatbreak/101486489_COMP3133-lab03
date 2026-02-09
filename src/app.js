const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const restaurantsRouter = require("./routes/restaurants");

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.get("/", (req, res) => {
  res.json({ message: "Lab 03 API running" });
});

app.use("/restaurants", restaurantsRouter);

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

module.exports = app;