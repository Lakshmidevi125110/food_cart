import API from "../services/api";

function FoodCard({ food }) {

    const addToCart = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await API.post(
                "/cart/add",
                {
                    foodId: food._id,
                    quantity: 1
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert(response.data.message);

        } catch (error) {

            console.log(error);

            alert(
                error.response?.data?.message ||
                "Failed to add item"
            );

        }

    };

    return (
        <div
            style={{
                border: "1px solid gray",
                padding: "15px",
                margin: "15px",
                width: "300px"
            }}
        >
            <img
                src={food.image}
                alt={food.name}
                width="250"
            />

            <h2>{food.name}</h2>

            <p>Category : {food.category}</p>

            <p>₹ {food.price}</p>

            <button onClick={addToCart}>
                Add To Cart
            </button>

        </div>
    );
}

export default FoodCard;