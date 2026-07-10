import { Link, useNavigate } from "react-router-dom";

function Navbar() {

    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/");
    };

    return (
        <div>
            <h2>AI Food Delivery</h2>

            <Link to="/home">Home</Link>
            {" | "}

            <Link to="/cart">Cart</Link>
            {" | "}

            <Link to="/orders">Orders</Link>
            {" | "}

            <button onClick={handleLogout}>
                Logout
            </button>
        </div>
    );
}

export default Navbar;