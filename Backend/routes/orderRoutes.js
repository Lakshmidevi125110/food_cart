const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
    placeOrder,
    getOrders
} = require("../controllers/orderController");

router.post("/place", authMiddleware, placeOrder);

router.get("/", authMiddleware, getOrders);

module.exports = router;