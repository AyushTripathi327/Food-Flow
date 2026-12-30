// import express from "express";
// import prisma from "../config/db.js";

// const router = express.Router();
// // Get all orders of a user
// router.get("/:userId", async (req, res) => {
//     try {
//         const userId = Number(req.params.userId);

//         const orders = await prisma.order.findMany({
//             where: {
//                 userId: userId
//             },
//             include: {
//                 items: {
//                     include: {
//                         menuItem: true
//                     }
//                 }
//             }
//         });

//         res.json({
//             message: "Orders fetched successfully!",
//             orders: orders
//         });

//     } catch (error) {
//         console.log("Get Orders Error:", error);

//         res.status(500).json({
//             message: "Unable to fetch orders."
//         });
//     }
// });
// // Update Order Status
// router.put("/:id/status", async (req, res) => {
//     try {
//         const orderId = Number(req.params.id);
//         const { status } = req.body;

//         if (!status) {
//             return res.status(400).json({
//                 message: "Order status is required."
//             });
//         }

//         const updatedOrder = await prisma.order.update({
//             where: {
//                 id: orderId
//             },
//             data: {
//                 status: status
//             }
//         });

//         res.json({
//             message: "Order status updated successfully!",
//             order: updatedOrder
//         });

//     } catch (error) {
//         console.log("Update Order Status Error:", error);

//         res.status(500).json({
//             message: "Unable to update order status."
//         });
//     }
// });
// // Cancel Order
// router.put("/:id/cancel", async (req, res) => {
//     try {
//         const orderId = Number(req.params.id);

//         const order = await prisma.order.findUnique({
//             where: {
//                 id: orderId
//             }
//         });

//         if (!order) {
//             return res.status(404).json({
//                 message: "Order not found."
//             });
//         }

//         if (order.status !== "PENDING") {
//             return res.status(400).json({
//                 message: "Order cannot be cancelled."
//             });
//         }

//         const cancelledOrder = await prisma.order.update({
//             where: {
//                 id: orderId
//             },
//             data: {
//                 status: "CANCELLED"
//             }
//         });

//         res.json({
//             message: "Order cancelled successfully!",
//             order: cancelledOrder
//         });

//     } catch (error) {
//         console.log("Cancel Order Error:", error);

//         res.status(500).json({
//             message: "Unable to cancel order."
//         });
//     }
// });

// // Place new order
// router.post("/", async (req, res) => {
//     try {
//         const { userId } = req.body;

//         if (!userId) {
//             return res.status(400).json({
//                 message: "User ID is required."
//             });
//         }

//         const cart = await prisma.cart.findUnique({
//             where: {
//                 userId: Number(userId)
//             },
//             include: {
//                 items: {
//                     include: {
//                         menuItem: true
//                     }
//                 }
//             }
//         });

//         if (!cart || cart.items.length === 0) {
//             return res.status(400).json({
//                 message: "Cart is empty."
//             });
//         }

//         let totalAmount = 0;

//         cart.items.forEach(function (item) {
//             totalAmount = totalAmount + item.menuItem.price * item.quantity;
//         });

//         const newOrder = await prisma.order.create({
//             data: {
//                 userId: Number(userId),
//                 totalAmount: totalAmount,
//                 items: {
//                     create: cart.items.map(function (item) {
//                         return {
//                             menuItemId: item.menuItemId,
//                             quantity: item.quantity,
//                             price: item.menuItem.price
//                         };
//                     })
//                 }
//             },
//             include: {
//                 items: true
//             }
//         });

//         await prisma.cartItem.deleteMany({
//             where: {
//                 cartId: cart.id
//             }
//         });

//         res.status(201).json({
//             message: "Order placed successfully!",
//             order: newOrder
//         });

//     } catch (error) {
//         console.log("Order Error:", error);

//         res.status(500).json({
//             message: "Unable to place order."
//         });
//     }
// });

// export default router;

// import express from "express";
// import prisma from "../config/db.js";
// import authMiddleware from "../middleware/authMiddleware.js";
// import customerMiddleware from "../middleware/customerMiddleware.js";
// import adminMiddleware from "../middleware/adminMiddleware.js";
// const router = express.Router();

// router.use(authMiddleware);

// // Get all orders of a user
// router.get("/:userId",customerMiddleware, async (req, res) => {
//     try {
//         const userId = Number(req.params.userId);

//         const orders = await prisma.order.findMany({
//             where: {
//                 userId: userId
//             },
//             include: {
//                 items: {
//                     include: {
//                         menuItem: true
//                     }
//                 }
//             }
//         });

//         res.json({
//             message: "Orders fetched successfully!",
//             orders: orders
//         });

//     } catch (error) {
//         console.log("Get Orders Error:", error);

//         res.status(500).json({
//             message: "Unable to fetch orders."
//         });
//     }
// });

// // Get Single Order Details
// router.get("/details/:id", customerMiddleware, async (req, res) => {
//     try {
//         const orderId = Number(req.params.id);

//         const order = await prisma.order.findUnique({
//             where: {
//                 id: orderId
//             },
//             include: {
//                 items: {
//                     include: {
//                         menuItem: true
//                     }
//                 }
//             }
//         });

//         if (!order) {
//             return res.status(404).json({
//                 message: "Order not found."
//             });
//         }
//         if (order.userId !== Number(req.user.id)) {
//     return res.status(403).json({
//         message: "You cannot access another user's order."
//     });
// }

//         res.json({
//             message: "Order details fetched successfully!",
//             order: order
//         });

//     } catch (error) {
//         console.log("Order Details Error:", error);

//         res.status(500).json({
//             message: "Unable to fetch order details."
//         });
//     }
// });

// // Update Order Status
// router.put("/:id/status",adminMiddleware, async (req, res) => {
//     try {
//         const orderId = Number(req.params.id);
//         const { status } = req.body;

//         if (!status) {
//             return res.status(400).json({
//                 message: "Order status is required."
//             });
//         }

//         const updatedOrder = await prisma.order.update({
//             where: {
//                 id: orderId
//             },
//             data: {
//                 status: status
//             }
//         });

//         res.json({
//             message: "Order status updated successfully!",
//             order: updatedOrder
//         });

//     } catch (error) {
//         console.log("Update Order Status Error:", error);

//         res.status(500).json({
//             message: "Unable to update order status."
//         });
//     }
// });

// // Cancel Order
// router.put("/:id/cancel", customerMiddleware, async (req, res) => {
//     try {
//         const orderId = Number(req.params.id);

//         const order = await prisma.order.findUnique({
//             where: {
//                 id: orderId
//             }
//         });

//         if (!order) {
//             return res.status(404).json({
//                 message: "Order not found."
//             });
//         }

//         if (order.userId !== Number(req.user.id)) {
//           return res.status(403).json({
//            message: "You cannot cancel another user's order."
//       });
// }

//         if (order.status !== "PENDING") {
//             return res.status(400).json({
//                 message: "Order cannot be cancelled."
//             });
//         }

//         const cancelledOrder = await prisma.order.update({
//             where: {
//                 id: orderId
//             },
//             data: {
//                 status: "CANCELLED"
//             }
//         });

//         res.json({
//             message: "Order cancelled successfully!",
//             order: cancelledOrder
//         });

//     } catch (error) {
//         console.log("Cancel Order Error:", error);

//         res.status(500).json({
//             message: "Unable to cancel order."
//         });
//     }
// });

// // Place new order
// router.post("/",customerMiddleware, async (req, res) => {
//     try {
//         const userId = Number(req.user.id);

//         const cart = await prisma.cart.findUnique({
//             where: {
//                 userId: Number(userId)
//             },
//             include: {
//                 items: {
//                     include: {
//                         menuItem: true
//                     }
//                 }
//             }
//         });

//         if (!cart || cart.items.length === 0) {
//             return res.status(400).json({
//                 message: "Cart is empty."
//             });
//         }

//         let totalAmount = 0;

//         cart.items.forEach(function (item) {
//             totalAmount = totalAmount + item.menuItem.price * item.quantity;
//         });

//         const newOrder = await prisma.order.create({
//             data: {
//                 userId: Number(userId),
//                 totalAmount: totalAmount,
//                 items: {
//                     create: cart.items.map(function (item) {
//                         return {
//                             menuItemId: item.menuItemId,
//                             quantity: item.quantity,
//                             price: item.menuItem.price
//                         };
//                     })
//                 }
//             },
//             include: {
//                 items: true
//             }
//         });

//         await prisma.cartItem.deleteMany({
//             where: {
//                 cartId: cart.id
//             }
//         });

//         res.status(201).json({
//             message: "Order placed successfully!",
//             order: newOrder
//         });

//     } catch (error) {
//         console.log("Order Error:", error);

//         res.status(500).json({
//             message: "Unable to place order."
//         });
//     }
// });
// // Assign Rider to Order
// router.put("/:id/assign-rider",adminMiddleware, async (req, res) => {
//     try {
//         const orderId = Number(req.params.id);
//         const { riderId } = req.body;

//         const order = await prisma.order.findUnique({
//             where: {
//                 id: orderId
//             }
//         });

//         if (!order) {
//             return res.status(404).json({
//                 message: "Order not found."
//             });
//         }

//         const rider = await prisma.rider.findUnique({
//             where: {
//                 id: Number(riderId)
//             }
//         });

//         if (!rider) {
//             return res.status(404).json({
//                 message: "Rider not found."
//             });
//         }

//         if (rider.status !== "APPROVED") {
//             return res.status(400).json({
//                 message: "Rider is not approved."
//             });
//         }

//         await prisma.order.update({
//             where: {
//                 id: orderId
//             },
//             data: {
//                 riderId: Number(riderId)
//             }
//         });

//         res.json({
//             message: "Rider assigned to order successfully!"
//         });

//     } catch (error) {
//         console.log("Assign Rider Error:", error);

//         res.status(500).json({
//             message: "Unable to assign rider."
//         });
//     }
// });
// // Customer Order Tracking
// router.get("/:id/tracking",customerMiddleware,  async (req, res) => {
//     try {
//         const orderId = Number(req.params.id);

//         const order = await prisma.order.findUnique({
//             where: {
//                 id: orderId
//             },
//             include: {
//                 items: {
//                     include: {
//                         menuItem: true
//                     }
//                 },
//                 rider: {
//                     select: {
//                         id: true,
//                         name: true,
//                         phone: true,
//                         vehicleType: true,
//                         vehicleNumber: true
//                     }
//                 }
//             }
//         });

//         if (!order) {
//             return res.status(404).json({
//                 message: "Order not found."
//             });
//         }

//         if (order.userId !== Number(req.user.id)) {
//             return res.status(403).json({
//             message: "You cannot track another user's order."
//        });
// }

//         res.json({
//             message: "Order tracking details fetched successfully!",
//             order: order
//         });

//     } catch (error) {
//         console.log("Order Tracking Error:", error);

//         res.status(500).json({
//             message: "Unable to get order tracking details."
//         });
//     }
// });
// // Get Rider Live Location
// router.get("/:id/rider-location",customerMiddleware, async (req, res) => {
//     try {
//         const orderId = Number(req.params.id);

//         const order = await prisma.order.findUnique({
//             where: {
//                 id: orderId
//             },
//             include: {
//                 rider: {
//                     select: {
//                         name: true,
//                         phone: true,
//                         latitude: true,
//                         longitude: true
//                     }
//                 }
//             }
//         });

//         if (!order) {
//             return res.status(404).json({
//                 message: "Order not found."
//             });
//         }

//         if (order.userId !== Number(req.user.id)) {
//           return res.status(403).json({
//            message: "You cannot access another user's rider location."
//        });
// }

//         if (!order.rider) {
//             return res.status(404).json({
//                 message: "No rider assigned to this order."
//             });
//         }

//         res.json({
//             message: "Rider location fetched successfully!",
//             rider: order.rider
//         });

//     } catch (error) {
//         console.log("Rider Location Error:", error);

//         res.status(500).json({
//             message: "Unable to get rider location."
//         });
//     }
// });
// // Update Payment
// router.put("/:id/payment",customerMiddleware, async (req, res) => {
//     try {
//         const orderId = Number(req.params.id);
//         const { paymentMethod } = req.body;

//         if (paymentMethod !== "COD" && paymentMethod !== "ONLINE") {
//             return res.status(400).json({
//                 message: "Invalid payment method."
//             });
//         }

//         const order = await prisma.order.findUnique({
//             where: {
//                 id: orderId
//             }
//         });

//         if (!order) {
//             return res.status(404).json({
//                 message: "Order not found."
//             });
//         }

//          if (order.userId !== Number(req.user.id)) {
//             return res.status(403).json({
//             message: "You cannot update another user's payment."
//         });
// }

//         let paymentStatus = "PENDING";

//         if (paymentMethod === "COD") {
//             paymentStatus = "PENDING";
//         }

//         if (paymentMethod === "ONLINE") {
//             paymentStatus = "PAID";
//         }

//         await prisma.order.update({
//             where: {
//                 id: orderId
//             },
//             data: {
//                 paymentMethod: paymentMethod,
//                 paymentStatus: paymentStatus
//             }
//         });

//         res.json({
//             message: "Payment details updated successfully!",
//             paymentMethod: paymentMethod,
//             paymentStatus: paymentStatus
//         });

//     } catch (error) {
//         console.log("Payment Error:", error);

//         res.status(500).json({
//             message: "Unable to update payment details."
//         });
//     }
// });
// // Get Payment Details
// router.get("/:id/payment", customerMiddleware, async (req, res) => {
//     try {
//         const orderId = Number(req.params.id);

//         const order = await prisma.order.findUnique({
//             where: {
//                 id: orderId
//             },
//             select: {
//                 id: true,
//                 userId: true,
//                 totalAmount: true,
//                 paymentMethod: true,
//                 paymentStatus: true
//             }
//         });

//         if (!order) {
//             return res.status(404).json({
//                 message: "Order not found."
//             });
//         }
//         if (order.userId !== Number(req.user.id)) {
//             return res.status(403).json({
//             message: "You cannot access another user's payment."
//     });
// }

//      res.json({
//       message: "Payment details fetched successfully!",
//       payment: {
//         id: order.id,
//         totalAmount: order.totalAmount,
//         paymentMethod: order.paymentMethod,
//         paymentStatus: order.paymentStatus
//     }
// });

//     } catch (error) {
//         console.log("Get Payment Error:", error);

//         res.status(500).json({
//             message: "Unable to get payment details."
//         });
//     }
// });

// export default router;

import express from "express";
import prisma from "../config/db.js";
import authMiddleware from "../middleware/authMiddleware.js";
import customerMiddleware from "../middleware/customerMiddleware.js";
import adminMiddleware from "../middleware/adminMiddleware.js";

const router = express.Router();

router.use(authMiddleware);

// Get all orders of a user
router.get("/:userId", customerMiddleware, async (req, res) => {
    try {
        const userId = Number(req.params.userId);

        if (userId !== Number(req.user.id)) {
            return res.status(403).json({
                message: "You cannot access another user's orders."
            });
        }

        const orders = await prisma.order.findMany({
            where: { userId: userId },
            include: {
                items: {
                    include: { menuItem: true }
                }
            }
        });

        res.json({
            message: "Orders fetched successfully!",
            orders: orders
        });

    } catch (error) {
        console.log("Get Orders Error:", error);
        res.status(500).json({
            message: "Unable to fetch orders."
        });
    }
});

// Get Single Order Details
router.get("/details/:id", customerMiddleware, async (req, res) => {
    try {
        const orderId = Number(req.params.id);

        const order = await prisma.order.findUnique({
            where: { id: orderId },
            include: {
                items: {
                    include: { menuItem: true }
                }
            }
        });

        if (!order) {
            return res.status(404).json({
                message: "Order not found."
            });
        }

        if (order.userId !== Number(req.user.id)) {
            return res.status(403).json({
                message: "You cannot access another user's order."
            });
        }

        res.json({
            message: "Order details fetched successfully!",
            order: order
        });

    } catch (error) {
        console.log("Order Details Error:", error);
        res.status(500).json({
            message: "Unable to fetch order details."
        });
    }
});

// Get All Orders (Admin)
router.get("/admin/all", adminMiddleware, async (req, res) => {
    try {
        const orders = await prisma.order.findMany({
            include: {
                items: {
                    include: { menuItem: true }
                },
                user: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                        phone: true
                    }
                },
                rider: {
                    select: {
                        id: true,
                        name: true,
                        phone: true
                    }
                }
            }
        });

        res.json({
            message: "All orders fetched successfully!",
            orders: orders
        });

    } catch (error) {
        console.log("Admin Get Orders Error:", error);
        res.status(500).json({
            message: "Unable to fetch all orders."
        });
    }
});

// Update Order Status
router.put("/:id/status", adminMiddleware, async (req, res) => {
    try {
        const orderId = Number(req.params.id);
        const { status } = req.body;

        if (!status) {
            return res.status(400).json({
                message: "Order status is required."
            });
        }

        const updatedOrder = await prisma.order.update({
            where: { id: orderId },
            data: { status: status }
        });

        res.json({
            message: "Order status updated successfully!",
            order: updatedOrder
        });

    } catch (error) {
        console.log("Update Order Status Error:", error);
        res.status(500).json({
            message: "Unable to update order status."
        });
    }
});

// Cancel Order
router.put("/:id/cancel", customerMiddleware, async (req, res) => {
    try {
        const orderId = Number(req.params.id);

        const order = await prisma.order.findUnique({
            where: { id: orderId }
        });

        if (!order) {
            return res.status(404).json({
                message: "Order not found."
            });
        }

        if (order.userId !== Number(req.user.id)) {
            return res.status(403).json({
                message: "You cannot cancel another user's order."
            });
        }

        if (order.status !== "PENDING") {
            return res.status(400).json({
                message: "Order cannot be cancelled."
            });
        }

        const cancelledOrder = await prisma.order.update({
            where: { id: orderId },
            data: { status: "CANCELLED" }
        });

        res.json({
            message: "Order cancelled successfully!",
            order: cancelledOrder
        });

    } catch (error) {
        console.log("Cancel Order Error:", error);
        res.status(500).json({
            message: "Unable to cancel order."
        });
    }
});

// Place New Order
router.post("/", customerMiddleware, async (req, res) => {
    try {
        const userId = Number(req.user.id);

        const cart = await prisma.cart.findUnique({
            where: { userId: userId },
            include: {
                items: {
                    include: { menuItem: true }
                }
            }
        });

        if (!cart || cart.items.length === 0) {
            return res.status(400).json({
                message: "Cart is empty."
            });
        }

        let totalAmount = 0;

        cart.items.forEach(function (item) {
            totalAmount += item.menuItem.price * item.quantity;
        });

        const newOrder = await prisma.order.create({
            data: {
                userId: userId,
                totalAmount: totalAmount,
                items: {
                    create: cart.items.map(function (item) {
                        return {
                            menuItemId: item.menuItemId,
                            quantity: item.quantity,
                            price: item.menuItem.price
                        };
                    })
                }
            },
            include: { items: true }
        });

        await prisma.cartItem.deleteMany({
            where: { cartId: cart.id }
        });

        res.status(201).json({
            message: "Order placed successfully!",
            order: newOrder
        });

    } catch (error) {
        console.log("Order Error:", error);
        res.status(500).json({
            message: "Unable to place order."
        });
    }
});

// Assign Rider to Order
router.put("/:id/assign-rider", adminMiddleware, async (req, res) => {
    try {
        const orderId = Number(req.params.id);
        const { riderId } = req.body;

        const order = await prisma.order.findUnique({
            where: { id: orderId }
        });

        if (!order) {
            return res.status(404).json({
                message: "Order not found."
            });
        }

        const rider = await prisma.rider.findUnique({
            where: { id: Number(riderId) }
        });

        if (!rider) {
            return res.status(404).json({
                message: "Rider not found."
            });
        }

        if (rider.status !== "APPROVED") {
            return res.status(400).json({
                message: "Rider is not approved."
            });
        }

        await prisma.order.update({
            where: { id: orderId },
            data: { riderId: Number(riderId) }
        });

        res.json({
            message: "Rider assigned to order successfully!"
        });

    } catch (error) {
        console.log("Assign Rider Error:", error);
        res.status(500).json({
            message: "Unable to assign rider."
        });
    }
});

// Customer Order Tracking
router.get("/:id/tracking", customerMiddleware, async (req, res) => {
    try {
        const orderId = Number(req.params.id);

        const order = await prisma.order.findUnique({
            where: { id: orderId },
            include: {
                items: {
                    include: { menuItem: true }
                },
                rider: {
                    select: {
                        id: true,
                        name: true,
                        phone: true,
                        vehicleType: true,
                        vehicleNumber: true
                    }
                }
            }
        });

        if (!order) {
            return res.status(404).json({
                message: "Order not found."
            });
        }

        if (order.userId !== Number(req.user.id)) {
            return res.status(403).json({
                message: "You cannot track another user's order."
            });
        }

        res.json({
            message: "Order tracking details fetched successfully!",
            order: order
        });

    } catch (error) {
        console.log("Order Tracking Error:", error);
        res.status(500).json({
            message: "Unable to get order tracking details."
        });
    }
});

// Get Rider Live Location
router.get("/:id/rider-location", customerMiddleware, async (req, res) => {
    try {
        const orderId = Number(req.params.id);

        const order = await prisma.order.findUnique({
            where: { id: orderId },
            include: {
                rider: {
                    select: {
                        name: true,
                        phone: true,
                        latitude: true,
                        longitude: true
                    }
                }
            }
        });

        if (!order) {
            return res.status(404).json({
                message: "Order not found."
            });
        }

        if (order.userId !== Number(req.user.id)) {
            return res.status(403).json({
                message: "You cannot access another user's rider location."
            });
        }

        if (!order.rider) {
            return res.status(404).json({
                message: "No rider assigned to this order."
            });
        }

        res.json({
            message: "Rider location fetched successfully!",
            rider: order.rider
        });

    } catch (error) {
        console.log("Rider Location Error:", error);
        res.status(500).json({
            message: "Unable to get rider location."
        });
    }
});

// Update Payment
router.put("/:id/payment", customerMiddleware, async (req, res) => {
    try {
        const orderId = Number(req.params.id);
        const { paymentMethod } = req.body;

        if (paymentMethod !== "COD" && paymentMethod !== "ONLINE") {
            return res.status(400).json({
                message: "Invalid payment method."
            });
        }

        const order = await prisma.order.findUnique({
            where: { id: orderId }
        });

        if (!order) {
            return res.status(404).json({
                message: "Order not found."
            });
        }

        if (order.userId !== Number(req.user.id)) {
            return res.status(403).json({
                message: "You cannot update another user's payment."
            });
        }

        let paymentStatus = "PENDING";

        if (paymentMethod === "ONLINE") {
            paymentStatus = "PAID";
        }

        await prisma.order.update({
            where: { id: orderId },
            data: {
                paymentMethod: paymentMethod,
                paymentStatus: paymentStatus
            }
        });

        res.json({
            message: "Payment details updated successfully!",
            paymentMethod: paymentMethod,
            paymentStatus: paymentStatus
        });

    } catch (error) {
        console.log("Payment Error:", error);
        res.status(500).json({
            message: "Unable to update payment details."
        });
    }
});

// Get Payment Details
router.get("/:id/payment", customerMiddleware, async (req, res) => {
    try {
        const orderId = Number(req.params.id);

        const order = await prisma.order.findUnique({
            where: { id: orderId },
            select: {
                id: true,
                userId: true,
                totalAmount: true,
                paymentMethod: true,
                paymentStatus: true
            }
        });

        if (!order) {
            return res.status(404).json({
                message: "Order not found."
            });
        }

        if (order.userId !== Number(req.user.id)) {
            return res.status(403).json({
                message: "You cannot access another user's payment."
            });
        }

        res.json({
            message: "Payment details fetched successfully!",
            payment: {
                id: order.id,
                totalAmount: order.totalAmount,
                paymentMethod: order.paymentMethod,
                paymentStatus: order.paymentStatus
            }
        });

    } catch (error) {
        console.log("Get Payment Error:", error);
        res.status(500).json({
            message: "Unable to get payment details."
        });
    }
});

export default router;