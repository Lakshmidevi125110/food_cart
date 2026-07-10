const Order = require("../models/Order");
const Cart = require("../models/Cart");

// Place Order
const placeOrder = async (req, res) => {
    try {

        const userId = req.user.userId;

        // Get user's cart items
        const cartItems = await Cart.find({
            userId
        }).populate("foodId");

        if (cartItems.length === 0) {
            return res.status(400).json({
                message: "Cart is Empty"
            });
        }

        // Prepare order items
        const items = cartItems.map((item) => ({
            foodId: item.foodId._id,
            quantity: item.quantity
        }));

        // Calculate total amount
        let totalAmount = 0;

        cartItems.forEach((item) => {
            totalAmount += item.foodId.price * item.quantity;
        });

        // Create order
        const order = new Order({
            userId,
            items,
            totalAmount
        });

        await order.save();

        // Clear cart after order placement
        await Cart.deleteMany({
            userId
        });

        res.status(201).json({
            message: "Order Placed Successfully",
            order
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};

// Get Orders
const getOrders = async (req, res) => {
    try {

        const userId = req.user.userId;

        const orders = await Order.find({
            userId
        })
            .populate("items.foodId");

        res.status(200).json(orders);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};

module.exports = {
    placeOrder,
    getOrders
};