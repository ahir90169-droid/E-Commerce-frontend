
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../services/api";
import "./MyOrders.css";

const MyOrders = () => {

    const navigate = useNavigate();

    const [orders, setOrders] = useState([]);

    const [loading, setLoading] = useState(true);


    // ==========================================
    // IMAGE URL
    // ==========================================

    const getImageUrl = (image) => {

        if (!image) {

            return "https://via.placeholder.com/150";

        }


        // Already full URL
        if (
            image.startsWith("http://") ||
            image.startsWith("https://")
        ) {

            return image;

        }


        // If image already contains uploads/
        if (image.startsWith("uploads/")) {

            return `http://localhost:3001/${image}`;

        }


        // If image already contains products/
        if (image.startsWith("products/")) {

            return `http://localhost:3001/uploads/${image}`;

        }


        // Normal image filename
        return `http://localhost:3001/uploads/products/${image}`;

    };


    // ==========================================
    // GET MY ORDERS
    // ==========================================

    const getMyOrders = async () => {

        try {

            const token = localStorage.getItem("token");


            if (!token) {

                navigate("/login");

                return;

            }


            const res = await API.post(

                "/order/my-orders",

                {},

                {

                    headers: {

                        Authorization:
                            `Bearer ${token}`

                    }

                }

            );


            console.log(
                "MY ORDERS:",
                res.data
            );


            setOrders(

                res.data.data || []

            );


        } catch (error) {

            console.log(
                "MY ORDERS ERROR:",
                error.response?.data ||
                error.message
            );


            if (
                error.response?.status === 401
            ) {

                localStorage.removeItem("token");

                navigate("/login");

            }

        } finally {

            setLoading(false);

        }

    };


    useEffect(() => {

        getMyOrders();

    }, []);


    // ==========================================
    // LOADING
    // ==========================================

    if (loading) {

        return (

            <div className="my-orders-loading">

                Loading Orders...

            </div>

        );

    }


    // ==========================================
    // PAGE
    // ==========================================

    return (

        <div className="my-orders-page">


            <div className="my-orders-container">


                <div className="my-orders-header">

                    <h1>
                        My Orders
                    </h1>

                    <p>
                        Your order history
                    </p>

                </div>



                {orders.length === 0 ? (

                    <div className="no-orders">

                        <div className="no-orders-icon">
                            📦
                        </div>

                        <h2>
                            No Orders Yet
                        </h2>

                        <p>
                            You haven't placed any orders yet.
                        </p>

                        <button
                            onClick={() =>
                                navigate("/products")
                            }
                        >
                            Start Shopping
                        </button>

                    </div>

                ) : (

                    <div className="orders-list">


                        {orders.map((order) => (

                            <div
                                className="order-card"
                                key={order._id}
                            >


                                {/* =========================
                                    ORDER HEADER
                                ========================= */}

                                <div className="order-header">

                                    <div>

                                        <span>
                                            Order ID
                                        </span>

                                        <strong>
                                            #{order._id.slice(-8)}
                                        </strong>

                                    </div>


                                    <div>

                                        <span>
                                            Order Date
                                        </span>

                                        <strong>

                                            {new Date(
                                                order.createdAt
                                            ).toLocaleDateString()}

                                        </strong>

                                    </div>


                                    <div>

                                        <span>
                                            Status
                                        </span>

                                        <strong
                                            className={`status ${order.orderStatus?.toLowerCase()}`}
                                        >
                                            {order.orderStatus}
                                        </strong>

                                    </div>

                                </div>



                                {/* =========================
                                    PRODUCTS
                                ========================= */}

                                <div className="order-products">


                                    {order.products?.map(
                                        (item, index) => {

                                            const product =
                                                item.product;


                                            if (!product) {

                                                return null;

                                            }


                                            const imageUrl =
                                                getImageUrl(
                                                    product.image
                                                );


                                            return (

                                                <div
                                                    className="order-product"
                                                    key={index}
                                                >


                                                    <div className="product-image-box">

                                                        <img

                                                            src={imageUrl}

                                                            alt={
                                                                product.name
                                                            }

                                                            onError={(e) => {

                                                                e.target.src =
                                                                    "https://via.placeholder.com/150";

                                                            }}

                                                        />

                                                    </div>



                                                    <div className="product-info">

                                                        <h3>
                                                            {product.name}
                                                        </h3>

                                                        <p>
                                                            ₹{product.price}
                                                        </p>

                                                        <span>
                                                            Quantity: {item.quantity}
                                                        </span>

                                                    </div>


                                                </div>

                                            );

                                        }
                                    )}


                                </div>



                                {/* =========================
                                    ORDER FOOTER
                                ========================= */}

                                <div className="order-footer">


                                    <div>

                                        <span>
                                            Payment
                                        </span>

                                        <strong>
                                            {order.paymentMethod}
                                        </strong>

                                    </div>


                                    <div>

                                        <span>
                                            Payment Status
                                        </span>

                                        <strong>
                                            {order.paymentStatus}
                                        </strong>

                                    </div>


                                    <div className="order-total">

                                        <span>
                                            Total Amount
                                        </span>

                                        <strong>
                                            ₹{order.totalPrice}
                                        </strong>

                                    </div>


                                </div>


                            </div>

                        ))}


                    </div>

                )}


            </div>

        </div>

    );

};

export default MyOrders;
