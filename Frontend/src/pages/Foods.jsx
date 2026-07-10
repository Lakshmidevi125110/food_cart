import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";
import FoodCard from "../components/FoodCard";

function Foods() {

    const [foods, setFoods] = useState([]);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("");

    useEffect(() => {

        fetchFoods();

    }, [search, category]);

    const fetchFoods = async () => {

        try {

            const response = await API.get(
                `/foods?search=${search}&category=${category}`
            );

            setFoods(response.data);

        } catch (error) {

            console.log(error);

        }

    };

    return (
        <div>

            <Navbar />

            <h1>Foods</h1>

            <input
                type="text"
                placeholder="Search Food..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{
                    padding: "10px",
                    margin: "10px"
                }}
            />

            <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                style={{
                    padding: "10px",
                    margin: "10px"
                }}
            >
                <option value="">All Categories</option>
                <option value="Breakfast">Breakfast</option>
                <option value="Lunch">Lunch</option>
                <option value="Dinner">Dinner</option>
                <option value="Snacks">Snacks</option>
            </select>

            {
                foods.map((food) => (

                    <FoodCard
                        key={food._id}
                        food={food}
                    />

                ))
            }

        </div>
    );
}

export default Foods;