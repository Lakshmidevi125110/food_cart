import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

function Orders() {

    const [orders, setOrders] = useState([]);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await API.get(
                "/orders",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setOrders(response.data);

        } catch (error) {

            console.log(error);

        }

    };

    return (
        <div>

            <Navbar />

            <h1>My Orders</h1>

            {
                orders.map((order) => (

                    <div
                        key={order._id}
                        style={{
                            border: "1px solid gray",
                            margin: "20px",
                            padding: "20px"
                        }}
                    >

                        <h3>Order ID: {order._id}</h3>

                        <p>Total Amount: ₹{order.totalAmount}</p>

                        <p>Status: {order.status}</p>

                        <h4>Items:</h4>

                        {
                            order.items.map((item) => (

                                <div key={item._id}>
                                    {item.foodId.name} × {item.quantity}
                                </div>

                            ))
                        }

                    </div>

                ))
            }

        </div>
    );
}

export default Orders;