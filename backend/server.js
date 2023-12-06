import express from "express";
import dotenv from "dotenv";
import dbConnection from "./config/db.js";
import productRoute from "./routes/productsRoute.js";
import { notFound, errorHandler } from "./middlewares/errorMiddleware.js";

// Load environment variables
dotenv.config();

// Connect to the database
dbConnection();

// Create an Express application
const app = express();

// Middleware to parse incoming JSON data
app.use(express.json());

// Route for products API
app.use("/api/products", productRoute);

// Middleware for handling 404 errors (Not Found)
app.use(notFound);

// Middleware for handling other errors
app.use(errorHandler);

// Start the server
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
