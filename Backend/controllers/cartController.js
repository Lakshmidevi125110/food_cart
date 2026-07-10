const Cart = require("../models/Cart");

// Add To Cart
const addToCart = async (req, res) => {
    try {

        const userId = req.user.userId;
        const { foodId, quantity } = req.body;

        let cartItem = await Cart.findOne({
            userId,
            foodId
        });

        if (cartItem) {

            cartItem.quantity += quantity;

            await cartItem.save();

            return res.status(200).json({
                message: "Cart Updated Successfully",
                cartItem
            });

        }

        cartItem = new Cart({
            userId,
            foodId,
            quantity
        });

        await cartItem.save();

        res.status(201).json({
            message: "Food Added To Cart",
            cartItem
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};

// Get Cart Items
const getCart = async (req, res) => {
    try {

        const userId = req.user.userId;

        const cartItems = await Cart.find({
            userId
        }).populate("foodId");

        res.status(200).json(cartItems);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};

// Increase Quantity
const increaseQuantity = async (req, res) => {
    try {

        const cartItem = await Cart.findById(req.params.id);

        cartItem.quantity += 1;

        await cartItem.save();

        res.status(200).json({
            message: "Quantity Increased"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};

// Decrease Quantity
const decreaseQuantity = async (req, res) => {
    try {

        const cartItem = await Cart.findById(req.params.id);

        if (cartItem.quantity > 1) {

            cartItem.quantity -= 1;

            await cartItem.save();

        } else {

            await Cart.findByIdAndDelete(req.params.id);

        }

        res.status(200).json({
            message: "Quantity Decreased"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};

// Remove Cart Item
const removeCartItem = async (req, res) => {
    try {

        await Cart.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: "Item Removed From Cart"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};

// Clear Cart
const clearCart = async (req, res) => {
    try {

        const userId = req.user.userId;

        await Cart.deleteMany({ userId });

        res.status(200).json({
            message: "Cart Cleared Successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};

module.exports = {
    addToCart,
    getCart,
    increaseQuantity,
    decreaseQuantity,
    removeCartItem,
    clearCart
};