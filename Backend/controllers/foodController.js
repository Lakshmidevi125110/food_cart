const Food = require("../models/Food");

// Add Food
const addFood = async (req, res) => {
    try {

        const {
            name,
            price,
            image,
            category,
            restaurantId
        } = req.body;

        const food = new Food({
            name,
            price,
            image,
            category,
            restaurantId
        });

        await food.save();

        res.status(201).json({
            message: "Food Added Successfully",
            food
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};

// Get All Foods (Search + Category Filter)
const getFoods = async (req, res) => {
    try {

        const search = req.query.search || "";
        const category = req.query.category || "";

        let query = {
            name: {
                $regex: search,
                $options: "i"
            }
        };

        if (category !== "") {

            query.category = category;

        }

        const foods = await Food.find(query)
            .populate("restaurantId");

        res.status(200).json(foods);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};

// Get Foods By Restaurant
const getFoodsByRestaurant = async (req, res) => {
    try {

        const foods = await Food.find({
            restaurantId: req.params.restaurantId
        });

        res.status(200).json(foods);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};

module.exports = {
    addFood,
    getFoods,
    getFoodsByRestaurant
};