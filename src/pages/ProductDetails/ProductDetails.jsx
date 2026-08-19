import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import API from "../../services/api";

import "./ProductDetails.css";

const ProductDetails = () => {

    const navigate = useNavigate();

    const { id } = useParams();

    const [product, setProduct] = useState(null);

    const [quantity, setQuantity] = useState(1);

    const [loading, setLoading] = useState(true);


    // =====================================
    // IMAGE URL
    // =====================================

    const getImageUrl = (image) => {

        if (!image) {

            return "https://via.placeholder.com/400";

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


        return `http://localhost:3001/uploads/products/${image}`;

    };


    // =====================================
    // GET SINGLE PRODUCT
    // =====================================

    const getProduct = async () => {

        try {

            setLoading(true);


            const res = await API.post(
                "/product/single",
                {
                    id: id
                }
            );


            console.log(
                "PRODUCT DETAILS:",
                res.data
            );


            if (res.data.success) {

                setProduct(
                    res.data.data
                );

            } else {

                setProduct(null);

            }


        } catch (error) {

            console.log(
                "PRODUCT DETAILS ERROR:",
                error.response?.data ||
                error.message
            );


            setProduct(null);

        } finally {

            setLoading(false);

        }

    };


    // =====================================
    // LOAD PRODUCT
    // =====================================

    useEffect(() => {

        if (id) {

            getProduct();

        }

    }, [id]);


    // =====================================
    // INCREASE QUANTITY
    // =====================================

    const increaseQty = () => {

        setQuantity(
            (prev) => prev + 1
        );

    };


    // =====================================
    // DECREASE QUANTITY
    // =====================================

    const decreaseQty = () => {

        setQuantity(
            (prev) => {

                if (prev > 1) {

                    return prev - 1;

                }

                return 1;

            }
        );

    };


    // =====================================
    // ADD TO CART
    // =====================================

    const addToCart = async () => {

        try {

            if (!product) {

                return;

            }


            const token =
                localStorage.getItem("token");


            if (!token) {

                alert(
                    "Please login first"
                );

                navigate("/login");

                return;

            }


            const res = await API.post(

                "/cart/add",

                {

                    product: product._id,

                    quantity: quantity

                },

                {

                    headers: {

                        Authorization:
                            `Bearer ${token}`

                    }

                }

            );


            alert(
                res.data.message ||
                "Product Added To Cart"
            );


        } catch (error) {

            console.log(
                "CART ERROR:",
                error.response?.data ||
                error.message
            );


            if (
                error.response?.status === 401
            ) {

                localStorage.removeItem(
                    "token"
                );

                navigate("/login");

                return;

            }


            alert(
                error.response?.data?.message ||
                "Something Went Wrong"
            );

        }

    };


    // =====================================
    // BUY NOW
    // =====================================

    const buyNow = () => {

        if (!product) {

            return;

        }


        const token =
            localStorage.getItem("token");


        if (!token) {

            alert(
                "Please login first"
            );

            navigate("/login");

            return;

        }


        console.log(
            "BUY NOW PRODUCT ID:",
            product._id
        );


        console.log(
            "BUY NOW QUANTITY:",
            quantity
        );


        // =================================
        // Send Product To Checkout
        // =================================

        navigate(

            "/checkout",

            {

                state: {

                    buyNow: true,

                    productId:
                        product._id,

                    product:
                        product,

                    quantity:
                        quantity

                }

            }

        );

    };


    // =====================================
    // LOADING
    // =====================================

    if (loading) {

        return (

            <div className="loading-text">

                <h2>
                    Loading Product...
                </h2>

            </div>

        );

    }


    // =====================================
    // PRODUCT NOT FOUND
    // =====================================

    if (!product) {

        return (

            <div className="loading-text">

                <h2>
                    Product Not Found
                </h2>

            </div>

        );

    }


    // =====================================
    // IMAGE
    // =====================================

    const imageUrl =
        getImageUrl(
            product.image
        );


    // =====================================
    // UI
    // =====================================

    return (

        <div className="product-details-page">


            <div className="product-details-container">


                {/* =================================
                    PRODUCT IMAGE
                ================================= */}

                <div className="product-image-section">


                    <img

                        src={imageUrl}

                        alt={product.name}

                        className="product-main-image"

                        onError={(e) => {

                            e.target.src =
                                "https://via.placeholder.com/400";

                        }}

                    />


                </div>



                {/* =================================
                    PRODUCT DETAILS
                ================================= */}

                <div className="product-details-info">


                    <h1 className="product-details-title">

                        {product.name}

                    </h1>


                    <p className="product-category-text">

                        Category : {product.category}

                    </p>


                    <div className="product-rating-box">

                        ⭐⭐⭐⭐⭐

                    </div>


                    <div className="product-price-section">

                        <span className="product-current-price">

                            ₹{product.price}

                        </span>

                    </div>


                    <p className="product-stock-status">

                        ✔ In Stock

                    </p>


                    <p className="product-description-text">

                        {product.description}

                    </p>



                    {/* =================================
                        QUANTITY
                    ================================= */}

                    <div className="product-qty-box">


                        <button
                            onClick={decreaseQty}
                        >

                            -

                        </button>


                        <span>

                            {quantity}

                        </span>


                        <button
                            onClick={increaseQty}
                        >

                            +

                        </button>


                    </div>



                    {/* =================================
                        BUTTONS
                    ================================= */}

                    <div className="product-action-buttons">


                        <button

                            className="product-add-cart-btn"

                            onClick={addToCart}

                        >

                            🛒 Add To Cart

                        </button>


                        <button

                            className="product-buy-now-btn"

                            onClick={buyNow}

                        >

                            ⚡ Buy Now

                        </button>


                    </div>



                    {/* =================================
                        EXTRA INFORMATION
                    ================================= */}

                    <div className="product-extra-info">

                        <p>
                            🚚 Free Delivery
                        </p>

                        <p>
                            🔄 7 Days Return
                        </p>

                        <p>
                            🔒 Secure Payment
                        </p>

                    </div>


                </div>


            </div>


        </div>

    );

};


export default ProductDetails;