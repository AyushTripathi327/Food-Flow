
import express from "express";
import prisma from "../config/db.js";

import authMiddleware from "../middleware/authMiddleware.js";
import customerMiddleware from "../middleware/customerMiddleware.js";

const router = express.Router();

router.use(authMiddleware);
router.use(customerMiddleware);

// Add item to cart
router.post("/", async (req, res) => {
    try {
        const { menuItemId, quantity } = req.body;

        if (!menuItemId) {
            return res.status(400).json({
                message: "Menu Item ID is required."
            });
        }

        const userId = Number(req.user.id);

        let cart = await prisma.cart.findUnique({
            where: {
                userId: userId
            }
        });

        if (!cart) {
            cart = await prisma.cart.create({
                data: {
                    userId: userId
                }
            });
        }

        const newCartItem = await prisma.cartItem.create({
            data: {
                cartId: cart.id,
                menuItemId: Number(menuItemId),
                quantity: Number(quantity) || 1
            }
        });

        res.status(201).json({
            message: "Item added to cart successfully!",
            cartItem: newCartItem
        });

    } catch (error) {
        res.status(500).json({
            message: "Unable to add item to cart."
        });
    }
});

// Get user's cart
router.get("/:userId", async (req, res) => {
    try {
        const userId = Number(req.params.userId);

        if (userId !== Number(req.user.id)) {
            return res.status(403).json({
                message: "You cannot access another user's cart."
            });
        }

        const cart = await prisma.cart.findUnique({
            where: {
                userId: userId
            },
            include: {
                items: {
                    include: {
                        menuItem: true
                    }
                }
            }
        });

        if (!cart) {
            return res.status(404).json({
                message: "Cart not found."
            });
        }

        res.status(200).json({
            cart: cart
        });

    } catch (error) {
        res.status(500).json({
            message: "Unable to fetch cart."
        });
    }
});

// Update cart item quantity
router.put("/:id", async (req, res) => {
    try {
        const { quantity } = req.body;

        if (!quantity || Number(quantity) < 1) {
            return res.status(400).json({
                message: "Quantity must be at least 1."
            });
        }

        const cartItem = await prisma.cartItem.findUnique({
            where: {
                id: Number(req.params.id)
            },
            include: {
                cart: true
            }
        });

        if (!cartItem) {
            return res.status(404).json({
                message: "Cart item not found."
            });
        }

        if (cartItem.cart.userId !== Number(req.user.id)) {
            return res.status(403).json({
                message: "You cannot update another user's cart."
            });
        }

        const updatedItem = await prisma.cartItem.update({
            where: {
                id: Number(req.params.id)
            },
            data: {
                quantity: Number(quantity)
            }
        });

        res.status(200).json({
            message: "Cart quantity updated successfully!",
            cartItem: updatedItem
        });

    } catch (error) {
        res.status(500).json({
            message: "Unable to update cart quantity."
        });
    }
});

// Remove item from cart
router.delete("/:id", async (req, res) => {
    try {
        const cartItem = await prisma.cartItem.findUnique({
            where: {
                id: Number(req.params.id)
            },
            include: {
                cart: true
            }
        });

        if (!cartItem) {
            return res.status(404).json({
                message: "Cart item not found."
            });
        }

        if (cartItem.cart.userId !== Number(req.user.id)) {
            return res.status(403).json({
                message: "You cannot remove another user's cart item."
            });
        }

        await prisma.cartItem.delete({
            where: {
                id: Number(req.params.id)
            }
        });

        res.status(200).json({
            message: "Item removed from cart successfully!"
        });

    } catch (error) {
        res.status(500).json({
            message: "Unable to remove item from cart."
        });
    }
});

export default router;
