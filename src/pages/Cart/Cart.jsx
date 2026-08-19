
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../services/api";
import "./Cart.css";

const Cart = () => {

    const navigate = useNavigate();

    const [cart, setCart] = useState([]);
    const [total, setTotal] = useState(0);


    // ===============================
    // IMAGE URL
    // ===============================

    const getImageUrl = (image) => {

        if (!image) {
            return "https://via.placeholder.com/150";
        }

        if (
            image.startsWith("http://") ||
            image.startsWith("https://")
        ) {
            return image;
        }

        if (image.startsWith("uploads/")) {
            return `http://localhost:3001/${image}`;
        }

        if (image.startsWith("products/")) {
            return `http://localhost:3001/uploads/${image}`;
        }

        return `http://localhost:3001/uploads/products/${image}`;
    };


    // ===============================
    // GET CART
    // ===============================

    const getCart = async () => {

        try {

            const res = await API.post("/cart/all");

            const validCart =
                (res.data.data || []).filter(
                    (item) =>
                        item &&
                        item.product
                );

            console.log("CART DATA:", validCart);

            setCart(validCart);

        } catch (error) {

            console.log(
                "GET CART ERROR:",
                error.response?.data ||
                error.message
            );

        }

    };


    useEffect(() => {

        getCart();

    }, []);


    // ===============================
    // TOTAL PRICE
    // ===============================

    useEffect(() => {

        let sum = 0;

        cart.forEach((item) => {

            if (item.product) {

                sum +=
                    Number(item.product.price) *
                    Number(item.quantity);

            }

        });

        setTotal(sum);

    }, [cart]);


    // ===============================
    // INCREASE QUANTITY
    // ===============================

    const increaseQty = async (item) => {

        try {

            await API.post(
                "/cart/update",
                {
                    id: item._id,
                    quantity: item.quantity + 1
                }
            );

            getCart();

        } catch (error) {

            console.log(
                "INCREASE QTY ERROR:",
                error.response?.data ||
                error.message
            );

        }

    };


    // ===============================
    // DECREASE QUANTITY
    // ===============================

    const decreaseQty = async (item) => {

        if (item.quantity === 1) {
            return;
        }

        try {

            await API.post(
                "/cart/update",
                {
                    id: item._id,
                    quantity: item.quantity - 1
                }
            );

            getCart();

        } catch (error) {

            console.log(
                "DECREASE QTY ERROR:",
                error.response?.data ||
                error.message
            );

        }

    };


    // ===============================
    // REMOVE PRODUCT
    // ===============================

    const removeItem = async (id) => {

        try {

            const res =
                await API.post(
                    "/cart/remove",
                    {
                        id
                    }
                );

            alert(
                res.data.message ||
                "Product Removed"
            );

            getCart();

        } catch (error) {

            console.log(
                "REMOVE CART ERROR:",
                error.response?.data ||
                error.message
            );

            alert(
                error.response?.data?.message ||
                "Something Went Wrong"
            );

        }

    };


    // ===============================
    // BUY NOW
    // ===============================

    const buyNow = (item) => {

        if (!item?.product) {
            return;
        }

        navigate(
            "/checkout",
            {
                state: {

                    buyNow: true,

                    product:
                        item.product,

                    quantity:
                        item.quantity

                }
            }
        );

    };


    // ===============================
    // IMAGE ERROR
    // ===============================

    const handleImageError = (e) => {

        e.target.onerror = null;

        e.target.src =
            "https://via.placeholder.com/150";

    };


    // ===============================
    // EMPTY CART
    // ===============================

    if (cart.length === 0) {

        return (

            <div className="cart-page">

                <div className="cart-empty-card">

                    <div className="empty-cart-icon">
                        🛒
                    </div>

                    <h1>
                        Your Cart is Empty
                    </h1>

                    <p>
                        Looks like you haven't added
                        anything to your cart yet.
                    </p>

                    <button
                        className="continue-shopping-btn"
                        onClick={() =>
                            navigate("/products")
                        }
                    >
                        Continue Shopping
                    </button>

                </div>

            </div>

        );

    }


    // ===============================
    // UI
    // ===============================

    return (

        <div className="cart-page">


            {/* ===============================
                HEADER
            =============================== */}

            <div className="cart-header">

                <div>

                    <span className="cart-small-title">
                        SHOPPING BAG
                    </span>

                    <h1>
                        My Cart
                    </h1>

                    <p>
                        Review your selected products
                        before checkout.
                    </p>

                </div>

                <div className="cart-item-count">

                    <span>
                        {cart.length}
                    </span>

                    <small>
                        Products
                    </small>

                </div>

            </div>



            <div className="cart-layout">


                {/* ===============================
                    CART PRODUCTS
                =============================== */}

                <div className="cart-products-section">


                    {cart.map((item) => {

                        const imageUrl =
                            getImageUrl(
                                item.product.image
                            );


                        const itemTotal =
                            Number(item.product.price) *
                            Number(item.quantity);


                        return (

                            <div
                                className="cart-card"
                                key={item._id}
                            >


                                {/* IMAGE */}

                                <div className="cart-image-wrapper">

                                    <img
                                        src={imageUrl}
                                        alt={item.product.name}
                                        onError={
                                            handleImageError
                                        }
                                    />

                                </div>



                                {/* PRODUCT INFO */}

                                <div className="cart-info">

                                    <span className="product-label">
                                        PRODUCT
                                    </span>

                                    <h3>
                                        {item.product.name}
                                    </h3>

                                    <p className="cart-product-price">
                                        ₹{item.product.price}
                                    </p>

                                    <span className="cart-product-total">
                                        Item Total: ₹{itemTotal}
                                    </span>

                                </div>



                                {/* QUANTITY */}

                                <div className="quantity-section">

                                    <span>
                                        QUANTITY
                                    </span>

                                    <div className="qty-box">

                                        <button
                                            onClick={() =>
                                                decreaseQty(item)
                                            }
                                        >
                                            −
                                        </button>

                                        <strong>
                                            {item.quantity}
                                        </strong>

                                        <button
                                            onClick={() =>
                                                increaseQty(item)
                                            }
                                        >
                                            +
                                        </button>

                                    </div>

                                </div>



                                {/* ACTIONS */}

                                <div className="cart-actions">


                                    <button
                                        className="buy-now-btn"
                                        onClick={() =>
                                            buyNow(item)
                                        }
                                    >
                                        <span>⚡</span>
                                        Buy Now
                                    </button>


                                    <button
                                        className="remove-btn"
                                        onClick={() =>
                                            removeItem(item._id)
                                        }
                                    >
                                        <span>×</span>
                                        Remove
                                    </button>


                                </div>


                            </div>

                        );

                    })}


                </div>



                {/* ===============================
                    CART SUMMARY
                =============================== */}

                <div className="cart-summary">


                    <div className="summary-top">

                        <span>
                            ORDER SUMMARY
                        </span>

                        <h2>
                            Your Purchase
                        </h2>

                    </div>



                    <div className="summary-row">

                        <span>
                            Products
                        </span>

                        <strong>
                            {cart.length}
                        </strong>

                    </div>


                    <div className="summary-row">

                        <span>
                            Subtotal
                        </span>

                        <strong>
                            ₹{total}
                        </strong>

                    </div>


                    <div className="summary-row">

                        <span>
                            Delivery
                        </span>

                        <strong className="free">
                            FREE
                        </strong>

                    </div>


                    <div className="summary-divider"></div>


                    <div className="summary-total">

                        <div>

                            <span>
                                Total Amount
                            </span>

                            <small>
                                Inclusive of applicable taxes
                            </small>

                        </div>

                        <strong>
                            ₹{total}
                        </strong>

                    </div>



                    <button
                        className="checkout-btn"
                        onClick={() =>
                            navigate("/checkout")
                        }
                    >
                        Proceed to Checkout
                        <span>→</span>
                    </button>



                    <button
                        className="continue-shopping"
                        onClick={() =>
                            navigate("/products")
                        }
                    >
                        ← Continue Shopping
                    </button>



                    <div className="secure-cart">

                        <span>
                            🔒
                        </span>

                        <div>

                            <strong>
                                Secure Checkout
                            </strong>

                            <p>
                                Your information is
                                protected and encrypted.
                            </p>

                        </div>

                    </div>


                </div>


            </div>


        </div>

    );

};

export default Cart;
