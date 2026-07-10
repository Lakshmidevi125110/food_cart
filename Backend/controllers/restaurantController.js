const Restaurant = require("../models/Restaurant");

// Add Restaurant
const addRestaurant = async (req, res) => {
    try {

        const {
            name,
            image,
            cuisine,
            rating,
            deliveryTime
        } = req.body;

        const restaurant = new Restaurant({
            name,
            image,
            cuisine,
            rating,
            deliveryTime
        });

        await restaurant.save();

        res.status(201).json({
            message: "Restaurant Added Successfully",
            restaurant
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};

// Get All Restaurants
const getRestaurants = async (req, res) => {
    try {

        const restaurants = await Restaurant.find();

        res.status(200).json(restaurants);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};

module.exports = {
    addRestaurant,
    getRestaurants
};