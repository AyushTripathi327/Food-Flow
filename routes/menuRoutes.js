import express from "express";
import prisma from "../config/db.js";
import authMiddleware from "../middleware/authMiddleware.js";
import adminMiddleware from "../middleware/adminMiddleware.js";

const router = express.Router();

// Get all menu items
router.get("/", async (req, res) => {
    try {
        const menuItems = await prisma.menuItem.findMany();

        res.status(200).json({
            menuItems: menuItems
        });

    } catch (error) {
        res.status(500).json({
            message: "Unable to fetch menu items."
        });
    }
});
// Add new menu item
router.post("/",authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const { name, description, price, image, restaurantId } = req.body;

        if (!name || !price || !restaurantId) {
            return res.status(400).json({
                message: "Name, price and restaurant ID are required."
            });
        }

        const newMenuItem = await prisma.menuItem.create({
            data: {
                name,
                description,
                price: Number(price),
                image,
                restaurantId: Number(restaurantId)
            }
        });

        res.status(201).json({
            message: "Menu item added successfully!",
            menuItem: newMenuItem
        });

    } catch (error) {
        res.status(500).json({
            message: "Unable to add menu item."
        });
    }
});

export default router;