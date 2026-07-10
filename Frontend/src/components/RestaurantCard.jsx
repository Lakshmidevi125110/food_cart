import { useNavigate } from "react-router-dom";

function RestaurantCard({ restaurant }) {

    const navigate = useNavigate();

    return (
        <div
            style={{
                border: "1px solid gray",
                padding: "15px",
                margin: "15px",
                width: "300px",
                cursor: "pointer"
            }}
            onClick={() => navigate("/foods")}
        >
            <img
                src={restaurant.image}
                alt={restaurant.name}
                width="250"
            />

            <h2>{restaurant.name}</h2>

            <p>Cuisine : {restaurant.cuisine}</p>

            <p>⭐ {restaurant.rating}</p>

            <p>{restaurant.deliveryTime}</p>

        </div>
    );
}

export default RestaurantCard;