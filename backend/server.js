import express from "express";
import dotenv from "dotenv";
import products from "./data/products.js";

dotenv.config();

const PORT = process.env.PORT || 4000;

const app = express();

app.get("/", (req, res) => {
  res.send("API is accessing this route...");
});

app.get("/api/products", (req, res) => {
  res.json(products);
});

app.get("/api/products/:id", (req, res) => {
  const product = products.find((p) => p._id === parseInt(req.params.id));
  res.send(product);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
