import express from "express";
import bcrypt from "bcryptjs";
import prisma from "../config/db.js";
import jwt from "jsonwebtoken";
import authMiddleware from "../middleware/authMiddleware.js";
import riderMiddleware from "../middleware/riderMiddleware.js";
import adminMiddleware from "../middleware/adminMiddleware.js";

const router = express.Router();

// Rider Registration
router.post("/register", async (req, res) => {
    try {
        const {
            name,
            email,
            password,
            phone,
            vehicleType,
            vehicleNumber,
            drivingLicence
        } = req.body;

        if (!name || !email || !password || !phone || !vehicleType || !vehicleNumber || !drivingLicence) {
            return res.status(400).json({
                message: "All fields are required."
            });
        }

        const existingRider = await prisma.rider.findUnique({
            where: {
                email: email
            }
        });

        if (existingRider) {
            return res.status(400).json({
                message: "Email already registered."
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newRider = await prisma.rider.create({
            data: {
                name: name,
                email: email,
                password: hashedPassword,
                phone: phone,
                vehicleType: vehicleType,
                vehicleNumber: vehicleNumber,
                drivingLicence: drivingLicence
            }
        });

        res.status(201).json({
            message: "Rider registered successfully!",
            rider: {
                id: newRider.id,
                name: newRider.name,
                email: newRider.email,
                status: newRider.status
            }
        });

    } catch (error) {
        console.log("Rider Registration Error:", error);

        res.status(500).json({
            message: "Unable to register rider."
        });
    }
});
// Rider Login
router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required."
            });
        }

        const rider = await prisma.rider.findUnique({
            where: {
                email: email
            }
        });

        if (!rider) {
            return res.status(404).json({
                message: "Rider not found."
            });
        }

        const isPasswordCorrect = await bcrypt.compare(
            password,
            rider.password
        );

        if (!isPasswordCorrect) {
            return res.status(400).json({
                message: "Invalid password."
            });
        }

        if (rider.status !== "APPROVED") {
            return res.status(403).json({
                message: "Your account is waiting for admin approval."
            });
        }
        const token = jwt.sign(
    {
        id: rider.id,
        role: "RIDER"
    },
    process.env.JWT_SECRET,
    {
        expiresIn: "1d"
    }
);

       res.json({
    message: "Rider login successful!",
    token: token,
    rider: {
        id: rider.id,
        name: rider.name,
        email: rider.email,
        status: rider.status
    }
});

    } catch (error) {
        console.log("Rider Login Error:", error);

        res.status(500).json({
            message: "Unable to login rider."
        });
    }
});
// Approve Rider
router.put("/:id/approve",authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const riderId = Number(req.params.id);

        const rider = await prisma.rider.findUnique({
            where: {
                id: riderId
            }
        });

        if (!rider) {
            return res.status(404).json({
                message: "Rider not found."
            });
        }

        const updatedRider = await prisma.rider.update({
            where: {
                id: riderId
            },
            data: {
                status: "APPROVED"
            }
        });

        res.json({
            message: "Rider approved successfully!",
            rider: updatedRider
        });

    } catch (error) {
        console.log("Approve Rider Error:", error);

        res.status(500).json({
            message: "Unable to approve rider."
        });
    }
});
// Get Rider Profile
router.get("/profile/:id", authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const riderId = Number(req.params.id);

        const rider = await prisma.rider.findUnique({
            where: {
                id: riderId
            },
            select: {
                id: true,
                name: true,
                email: true,
                phone: true,
                vehicleType: true,
                vehicleNumber: true,
               drivingLicence: true,
                status: true,
               latitude: true,
               longitude: true
            }
        });

        if (!rider) {
            return res.status(404).json({
                message: "Rider not found."
            });
        }

        res.json({
            rider: rider
        });

    } catch (error) {
        console.log("Rider Profile Error:", error);

        res.status(500).json({
            message: "Unable to get rider profile."
        });
    }
});
// Get All Riders
router.get("/",authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const riders = await prisma.rider.findMany({
            select: {
                id: true,
                name: true,
                email: true,
                phone: true,
                vehicleType: true,
                vehicleNumber: true,
                drivingLicence: true,
                status: true
            }
        });

        res.json({
            riders: riders
        });

    } catch (error) {
        console.log("Get Riders Error:", error);

        res.status(500).json({
            message: "Unable to get riders."
        });
    }
});
// Get Rider Assigned Orders
router.get("/:id/orders",authMiddleware, riderMiddleware, async (req, res) => {
    try {
        const riderId = Number(req.params.id);
        if (riderId !== Number(req.user.id)) {
    return res.status(403).json({
        message: "You cannot access another rider's orders."
    });
}

        const orders = await prisma.order.findMany({
            where: {
                riderId: riderId
            },
            include: {
                items: {
                    include: {
                        menuItem: true
                    }
                },
                user: {
                    select: {
                        name: true,
                        phone: true
                    }
                }
            }
        });

        res.json({
            orders: orders
        });

    } catch (error) {
        console.log("Rider Orders Error:", error);

        res.status(500).json({
            message: "Unable to get rider orders."
        });
    }
});
// Update Delivery Status
router.put("/:riderId/orders/:orderId/status",authMiddleware, riderMiddleware, async (req, res) => {
    try {
        const riderId = Number(req.params.riderId);
        if (riderId !== Number(req.user.id)) {
        return res.status(403).json({
            message: "You cannot update another rider's order."
        });
    }
        const orderId = Number(req.params.orderId);
        const { status } = req.body;

        if (status !== "OUT_FOR_DELIVERY" && status !== "DELIVERED") {
            return res.status(400).json({
                message: "Invalid delivery status."
            });
        }

        const order = await prisma.order.findUnique({
            where: {
                id: orderId
            }
        });

        if (!order) {
            return res.status(404).json({
                message: "Order not found."
            });
        }

        if (order.riderId !== riderId) {
            return res.status(403).json({
                message: "This order is not assigned to you."
            });
        }

        await prisma.order.update({
            where: {
                id: orderId
            },
            data: {
                status: status
            }
        });

        res.json({
            message: "Delivery status updated successfully!"
        });

    } catch (error) {
        console.log("Delivery Status Error:", error);

        res.status(500).json({
            message: "Unable to update delivery status."
        });
    }
});
// Update Rider Location
router.put("/:id/location",authMiddleware, riderMiddleware, async (req, res) => {
    try {
        const riderId = Number(req.params.id);
        if (riderId !== Number(req.user.id)) {
    return res.status(403).json({
        message: "You cannot update another rider's location."
    });
}
        const { latitude, longitude } = req.body;

        const rider = await prisma.rider.findUnique({
            where: {
                id: riderId
            }
        });

        if (!rider) {
            return res.status(404).json({
                message: "Rider not found."
            });
        }

        await prisma.rider.update({
            where: {
                id: riderId
            },
            data: {
                latitude: Number(latitude),
                longitude: Number(longitude)
            }
        });

        res.json({
            message: "Rider location updated successfully!"
        });

    } catch (error) {
        console.log("Update Rider Location Error:", error);

        res.status(500).json({
            message: "Unable to update rider location."
        });
    }
});
export default router;