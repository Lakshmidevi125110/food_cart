import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

function Cart() {

    const [cartItems, setCartItems] = useState([]);

    const token = localStorage.getItem("token");

    useEffect(() => {
        fetchCart();
    }, []);

    const fetchCart = async () => {

        try {

            const response = await API.get("/cart", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setCartItems(response.data);

        } catch (error) {

            console.log(error);

        }

    };

    const increaseQuantity = async (id) => {

        await API.put(`/cart/increase/${id}`, {}, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        fetchCart();

    };

    const decreaseQuantity = async (id) => {

        await API.put(`/cart/decrease/${id}`, {}, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        fetchCart();

    };

    const removeItem = async (id) => {

        await API.delete(`/cart/${id}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        fetchCart();

    };

    const placeOrder = async () => {

        try {

            const response = await API.post(
                "/orders/place",
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert(response.data.message);

            fetchCart();

        } catch (error) {

            alert(error.response?.data?.message || "Order Failed");

        }

    };

    let totalAmount = 0;

    cartItems.forEach((item) => {
        totalAmount += item.foodId.price * item.quantity;
    });

    return (
        <div>

            <Navbar />

            <h1>My Cart</h1>

            {
                cartItems.map((item) => (

                    <div
                        key={item._id}
                        style={{
                            border: "1px solid gray",
                            padding: "20px",
                            margin: "20px"
                        }}
                    >

                        <h2>{item.foodId.name}</h2>

                        <p>₹ {item.foodId.price}</p>

                        <button
                            onClick={() => decreaseQuantity(item._id)}
                        >
                            -
                        </button>

                        <span style={{ margin: "10px" }}>
                            {item.quantity}
                        </span>

                        <button
                            onClick={() => increaseQuantity(item._id)}
                        >
                            +
                        </button>

                        <br /><br />

                        <button
                            onClick={() => removeItem(item._id)}
                        >
                            Remove Item
                        </button>

                    </div>

                ))
            }

            <h2>Total Amount : ₹ {totalAmount}</h2>

            <button onClick={placeOrder}>
                Place Order
            </button>

        </div>
    );
}

export default Cart;