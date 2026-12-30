import express from "express";
import prisma from "../config/db.js";
import authMiddleware from "../middleware/authMiddleware.js";
import adminMiddleware from "../middleware/adminMiddleware.js";

const router = express.Router();

// Get all restaurants
router.get("/", async (req, res) => {
    try {
        const restaurants = await prisma.restaurant.findMany();

        res.status(200).json({
            restaurants: restaurants
        });

    } catch (error) {
        res.status(500).json({
            message: "Unable to fetch restaurants."
        });
    }
});

// Add new restaurant
router.post("/",authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const { name, address, phone, description, image } = req.body;

        if (!name || !address || !phone) {
            return res.status(400).json({
                message: "Name, address and phone are required."
            });
        }

        const newRestaurant = await prisma.restaurant.create({
            data: {
                name,
                address,
                phone,
                description,
                image
            }
        });

        res.status(201).json({
            message: "Restaurant added successfully!",
            restaurant: newRestaurant
        });

    } catch (error) {
        res.status(500).json({
            message: "Unable to add restaurant."
        });
    }
});

export default router;