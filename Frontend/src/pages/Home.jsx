import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";
import RestaurantCard from "../components/RestaurantCard";

function Home() {

    const [restaurants, setRestaurants] = useState([]);

    useEffect(() => {

        fetchRestaurants();

    }, []);

    const fetchRestaurants = async () => {

        try {

            const response =
                await API.get("/restaurants");

            setRestaurants(response.data);

        } catch (error) {

            console.log(error);

        }

    };

    return (
        <div>

            <Navbar />

            <h1>Restaurants</h1>

            {
                restaurants.map((restaurant) => (

                    <RestaurantCard
                        key={restaurant._id}
                        restaurant={restaurant}
                    />

                ))
            }

        </div>
    );
}

export default Home;