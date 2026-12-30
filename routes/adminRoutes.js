import express from "express";
import prisma from "../config/db.js";
import authMiddleware from "../middleware/authMiddleware.js";
import adminMiddleware from "../middleware/adminMiddleware.js";

const router = express.Router();

router.use(authMiddleware);
router.use(adminMiddleware);

// Get All Customers
router.get("/customers", async (req, res) => {
    try {
        const customers = await prisma.user.findMany({
            where: {
                role: "CUSTOMER"
            },
            select: {
                id: true,
                name: true,
                email: true,
                phone: true,
                createdAt: true
            }
        });

        res.json(customers);
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch customers"
        });
    }
});
// Get All Restaurants
router.get("/restaurants", async (req, res) => {
    try {
        const restaurants = await prisma.restaurant.findMany();

        res.json(restaurants);
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch restaurants"
        });
    }
});
// Get All Orders
router.get("/orders", async (req, res) => {
    try {
        const orders = await prisma.order.findMany({
            include: {
                user: {
                    select: {
                        name: true,
                        email: true
                    }
                },
                items: {
                    include: {
                        menuItem: true
                    }
                },
                rider: {
                    select: {
                        name: true,
                        phone: true
                    }
                }
            }
        });

        res.json(orders);
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch orders"
        });
    }
});
// Get All Riders
router.get("/riders", async (req, res) => {
    try {
        const riders = await prisma.rider.findMany({
            select: {
                id: true,
                name: true,
                email: true,
                phone: true,
                vehicleType: true,
                vehicleNumber: true,
                  status: true,
                  latitude: true,
                   longitude: true
            }
        });

        res.json(riders);
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch riders"
        });
    }
});

export default router;