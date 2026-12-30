// const express = require("express");

// const app = express();

// const PORT = 5000;

// // Read JSON data sent by the client
// app.use(express.json());

// // Welcome route
// app.get("/", (req, res) => {
//     res.send("Welcome to FoodFlow API!");
// });

// // Start the server
// app.listen(PORT, () => {
//     console.log(`FoodFlow server is running on port ${PORT}`);
// });
// import express from "express";
// import cors from "cors";
// import dotenv from "dotenv";

// // Load environment variables
// dotenv.config();

// const app = express();
// const PORT = process.env.PORT || 5000;

// // Middleware
// app.use(cors());
// app.use(express.json());

// // Home route
// app.get("/", (req, res) => {
//     res.status(200).send("Welcome to FoodFlow API!");
// });

// // Start server
// app.listen(PORT, () => {
//     console.log(`FoodFlow server is running on port ${PORT}`);
// });
// import express from "express";
// import cors from "cors";
// import dotenv from "dotenv";
// import prisma from "./config/db.js";
// import userRoutes from "./routes/userRoutes.js";
// import authRoutes from "./routes/authRoutes.js";

// dotenv.config();

// const app = express();
// const PORT = process.env.PORT || 5000;

// app.use(express.static("public"));
// app.use("/api/users", userRoutes);
// app.use("/api/auth", authRoutes);


// // Home route
// app.get("/", (req, res) => {
//     res.status(200).send("Welcome to FoodFlow API!");
// });

// // Database test route
// app.get("/test-db", async (req, res) => {
//     try {
//         await prisma.user.findMany();

//         res.send("Database connected successfully!");
//     } catch (error) {
//         res.status(500).send("Database connection failed!");
//     }
// });

// // Start server
// app.listen(PORT, () => {
//     console.log(`FoodFlow server is running on port ${PORT}`);
// });

import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import prisma from "./config/db.js";
import userRoutes from "./routes/userRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import restaurantRoutes from "./routes/restaurantRoutes.js";
import menuRoutes from "./routes/menuRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import riderRoutes from "./routes/riderRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

// API Routes
app.use("/api/users", userRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/restaurants", restaurantRoutes);
app.use("/api/menu", menuRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/riders", riderRoutes);
app.use("/api/admin", adminRoutes);
// Home Route
app.get("/", (req, res) => {
    res.send("Welcome to FoodFlow API!");
});

// Database Test Route
app.get("/test-db", async (req, res) => {
    try {
        await prisma.user.findMany();

        res.send("Database connected successfully!");
    } catch (error) {
        res.status(500).send("Database connection failed!");
    }
});

// Start Server
app.listen(PORT, () => {
    console.log(`FoodFlow server is running on port ${PORT}`);
});
