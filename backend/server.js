import express from "express";
import dotenv from "dotenv";
dotenv.config();

const PORT = process.env.PORT || 4000;

const app = express();

app.get("/", (req, res) => {
  res.send("API is accessing this route...");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
