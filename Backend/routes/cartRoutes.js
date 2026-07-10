const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
    addToCart,
    getCart,
    removeCartItem,
    clearCart,
    increaseQuantity,
    decreaseQuantity
} = require("../controllers/cartController");

router.post("/add", authMiddleware, addToCart);

router.get("/", authMiddleware, getCart);

router.delete("/:id", authMiddleware, removeCartItem);

router.delete("/clear", authMiddleware, clearCart);

router.put("/increase/:id", authMiddleware, increaseQuantity);

router.put("/decrease/:id", authMiddleware, decreaseQuantity);

module.exports = router;