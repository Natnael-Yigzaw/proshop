import path from "path";
import express from "express";
import helmet from "helmet";
import dotenv from "dotenv";
import dbConnection from "./config/db.js";
import productRoutes from "./routes/productsRoute.js";
import userRoutes from "./routes/usersRoute.js";
import orderRoutes from "./routes/orderRoute.js";
import uploadRoutes from "./routes/uploadRoute.js";
import { notFound, errorHandler } from "./middlewares/errorMiddleware.js";
import cookieParser from "cookie-parser";

// Load environment variables
dotenv.config();

// Connect to the database
dbConnection();

const app = express();

// Security headers: prevent clickjacking / UI redressing
app.use(
  helmet({
    frameguard: { action: "deny" },
    contentSecurityPolicy: false,
  })
);
app.use((req, res, next) => {
  res.setHeader("Content-Security-Policy", "frame-ancestors 'none'");
  next();
});

// Middleware to parse incoming JSON data
app.use(express.json());
// Middleware to parse incoming URL-encoded data
app.use(express.urlencoded({ extended: true }));
// Middleware to parse cookies
app.use(cookieParser());

app.use("/api/products", productRoutes);
app.use("/api/users", userRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/upload", uploadRoutes);

app.get("/api/config/paypal", (req, res) =>
  res.send({
    clientId: process.env.PAYPAL_CLIENT_ID,
  })
);

const _dirname = path.resolve();
app.use("/uploads", express.static(path.join(_dirname, "/uploads")));

if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(_dirname + "/frontend/build")));

  app.get("/{*splat}", (req, res) => {
    res.sendFile(path.resolve(_dirname, "frontend", "build", "index.html"));
  });
}

// Middleware for handling 404 errors (Not Found)
app.use(notFound);

// Middleware for handling other errors
app.use(errorHandler);

// Start the server
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
