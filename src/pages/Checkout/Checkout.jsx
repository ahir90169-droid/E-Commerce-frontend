import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import API from "../../services/api";

import "./Checkout.css";

const Checkout = () => {

    const navigate = useNavigate();

    const location = useLocation();


    // =====================================
    // BUY NOW DATA
    // =====================================

    const isBuyNow =
        location.state?.buyNow === true;


    const buyNowProduct =
        location.state?.product || null;


    const buyNowProductId =
        location.state?.productId ||
        location.state?.product?._id ||
        null;


    const buyNowQuantity =
        Number(location.state?.quantity) || 1;



    // =====================================
    // STATES
    // =====================================

    const [cart, setCart] = useState([]);

    const [total, setTotal] = useState(0);

    const [loading, setLoading] = useState(false);


    const [form, setForm] = useState({

        customerName: "",

        mobile: "",

        shippingAddress: "",

        paymentMethod: "COD"

    });



    // =====================================
    // GET CART
    // =====================================

    const getCart = async () => {

        try {

            const token =
                localStorage.getItem("token");


            if (!token) {

                navigate("/login");

                return;

            }


            const res = await API.post(

                "/cart/all",

                {},

                {

                    headers: {

                        Authorization:
                            `Bearer ${token}`

                    }

                }

            );


            const validCart =
                (res.data.data || [])
                    .filter(
                        (item) =>
                            item.product !== null
                    );


            setCart(validCart);


        } catch (error) {

            console.log(

                "GET CART ERROR:",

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

            }

        }

    };



    // =====================================
    // LOAD CART
    // =====================================

    useEffect(() => {

        if (!isBuyNow) {

            getCart();

        }

    }, [isBuyNow]);



    // =====================================
    // CALCULATE TOTAL
    // =====================================

    useEffect(() => {

        let sum = 0;


        // ===============================
        // BUY NOW TOTAL
        // ===============================

        if (
            isBuyNow &&
            buyNowProduct
        ) {

            sum =
                Number(
                    buyNowProduct.price
                ) *
                Number(
                    buyNowQuantity
                );

        }


        // ===============================
        // CART TOTAL
        // ===============================

        else {

            cart.forEach((item) => {

                if (item.product) {

                    sum +=

                        Number(
                            item.product.price
                        ) *

                        Number(
                            item.quantity
                        );

                }

            });

        }


        setTotal(sum);


    }, [

        isBuyNow,

        buyNowProduct,

        buyNowQuantity,

        cart

    ]);



    // =====================================
    // INPUT CHANGE
    // =====================================

    const handleChange = (e) => {

        setForm({

            ...form,

            [e.target.name]:
                e.target.value

        });

    };



    // =====================================
    // PLACE ORDER
    // =====================================

    const placeOrder = async () => {


        // ===============================
        // CUSTOMER NAME
        // ===============================

        if (
            !form.customerName.trim()
        ) {

            alert(
                "Enter Customer Name"
            );

            return;

        }



        // ===============================
        // MOBILE
        // ===============================

        if (
            !form.mobile.trim()
        ) {

            alert(
                "Enter Mobile Number"
            );

            return;

        }


        if (
            !/^[0-9]{10}$/.test(
                form.mobile
            )
        ) {

            alert(
                "Enter Valid Mobile Number"
            );

            return;

        }



        // ===============================
        // ADDRESS
        // ===============================

        if (
            !form.shippingAddress.trim()
        ) {

            alert(
                "Enter Shipping Address"
            );

            return;

        }



        // ===============================
        // CART EMPTY CHECK
        // ===============================

        if (

            !isBuyNow &&

            cart.length === 0

        ) {

            alert(
                "Cart Is Empty"
            );

            return;

        }



        // ===============================
        // BUY NOW PRODUCT CHECK
        // ===============================

        if (

            isBuyNow &&

            !buyNowProductId

        ) {

            alert(
                "Buy Now Product Not Found"
            );

            console.log(
                "BUY NOW STATE:",
                location.state
            );

            return;

        }



        try {

            setLoading(true);


            let res;



            // =================================
            // BUY NOW ORDER
            // =================================

            if (isBuyNow) {


                const orderData = {

                    productId:
                        buyNowProductId,

                    quantity:
                        buyNowQuantity,

                    customerName:
                        form.customerName,

                    mobile:
                        form.mobile,

                    shippingAddress:
                        form.shippingAddress,

                    paymentMethod:
                        form.paymentMethod

                };


                console.log(
                    "BUY NOW ORDER DATA:",
                    orderData
                );


                res = await API.post(

                    "/order/buy-now",

                    orderData,

                    {

                        headers: {

                            Authorization:
                                `Bearer ${localStorage.getItem("token")}`

                        }

                    }

                );

            }



            // =================================
            // CART ORDER
            // =================================

            else {


                res = await API.post(

                    "/order/create",

                    form,

                    {

                        headers: {

                            Authorization:
                                `Bearer ${localStorage.getItem("token")}`

                        }

                    }

                );

            }



            // =================================
            // RESPONSE
            // =================================

            console.log(

                "ORDER RESPONSE:",

                res.data

            );


            if (
                res.data.success
            ) {

                alert(

                    res.data.message ||

                    "Order Placed Successfully"

                );


                navigate(
                    "/my-orders"
                );


            } else {

                alert(

                    res.data.message ||

                    "Order Failed"

                );

            }



        } catch (error) {

            console.log(

                "PLACE ORDER ERROR:",

                error.response?.data ||

                error.message

            );


            if (
                error.response?.status === 401
            ) {

                localStorage.removeItem(
                    "token"
                );

                alert(
                    "Please login again"
                );

                navigate(
                    "/login"
                );

                return;

            }


            alert(

                error.response?.data?.message ||

                "Something Went Wrong"

            );


        } finally {

            setLoading(false);

        }

    };



    // =====================================
    // PRODUCT IMAGE
    // =====================================

    const getProductImage = (image) => {

        if (!image) {

            return "https://via.placeholder.com/150";

        }


        if (

            image.startsWith(
                "http://"
            ) ||

            image.startsWith(
                "https://"
            )

        ) {

            return image;

        }


        if (

            image.startsWith(
                "uploads/"
            )

        ) {

            return (

                `http://localhost:3001/${image}`

            );

        }


        return (

            `http://localhost:3001/uploads/products/${image}`

        );

    };



    // =====================================
    // DISPLAY PRODUCTS
    // =====================================

    const displayProducts =

        isBuyNow

            ? (

                buyNowProduct

                    ? [

                        {

                            _id:
                                "buy-now-product",

                            product:
                                buyNowProduct,

                            quantity:
                                buyNowQuantity

                        }

                    ]

                    : []

            )

            : cart;



    // =====================================
    // RENDER
    // =====================================

    return (

        <div className="premium-checkout-page">


            {/* =================================
                HEADER
            ================================= */}

            <div className="checkout-header">

                <div>

                    <h1>

                        {isBuyNow

                            ? "Buy Now Checkout"

                            : "Secure Checkout"

                        }

                    </h1>


                    <p>

                        Complete your order safely
                        and securely

                    </p>

                </div>


                <div className="secure-header-badge">

                    🔒 Secure Payment

                </div>

            </div>



            <div className="checkout-wrapper">


                {/* =================================
                    LEFT
                ================================= */}

                <div className="checkout-left">


                    {/* CUSTOMER DETAILS */}

                    <div className="checkout-section-card">


                        <div className="section-heading">


                            <div className="heading-icon">

                                👤

                            </div>


                            <div>

                                <h2>

                                    Customer Details

                                </h2>


                                <p>

                                    Enter delivery information

                                </p>

                            </div>

                        </div>



                        <div className="checkout-form-group">

                            <label>
                                Full Name
                            </label>


                            <input

                                type="text"

                                name="customerName"

                                placeholder="Enter your name"

                                value={
                                    form.customerName
                                }

                                onChange={
                                    handleChange
                                }

                            />

                        </div>



                        <div className="checkout-form-group">

                            <label>
                                Mobile Number
                            </label>


                            <input

                                type="text"

                                name="mobile"

                                maxLength="10"

                                placeholder="Enter mobile number"

                                value={
                                    form.mobile
                                }

                                onChange={
                                    handleChange
                                }

                            />

                        </div>



                        <div className="checkout-form-group">

                            <label>
                                Shipping Address
                            </label>


                            <textarea

                                name="shippingAddress"

                                rows="5"

                                placeholder="House No, Area, City, State"

                                value={
                                    form.shippingAddress
                                }

                                onChange={
                                    handleChange
                                }

                            />

                        </div>


                    </div>



                    {/* =================================
                        PAYMENT
                    ================================= */}

                    <div className="checkout-section-card">


                        <div className="section-heading">


                            <div className="heading-icon">

                                💳

                            </div>


                            <div>

                                <h2>
                                    Payment Method
                                </h2>


                                <p>
                                    Choose payment option
                                </p>

                            </div>


                        </div>



                        <div className="payment-options">


                            {/* COD */}

                            <label

                                className={

                                    form.paymentMethod === "COD"

                                        ? "payment-card active-payment"

                                        : "payment-card"

                                }

                            >

                                <input

                                    type="radio"

                                    name="paymentMethod"

                                    value="COD"

                                    checked={

                                        form.paymentMethod === "COD"

                                    }

                                    onChange={
                                        handleChange
                                    }

                                />


                                <div className="payment-icon">

                                    💵

                                </div>


                                <div>

                                    <h3>
                                        Cash On Delivery
                                    </h3>


                                    <p>
                                        Pay after receiving order
                                    </p>

                                </div>

                            </label>



                            {/* ONLINE */}

                            <label

                                className={

                                    form.paymentMethod === "Online"

                                        ? "payment-card active-payment"

                                        : "payment-card"

                                }

                            >

                                <input

                                    type="radio"

                                    name="paymentMethod"

                                    value="Online"

                                    checked={

                                        form.paymentMethod === "Online"

                                    }

                                    onChange={
                                        handleChange
                                    }

                                />


                                <div className="payment-icon">

                                    💳

                                </div>


                                <div>

                                    <h3>
                                        Online Payment
                                    </h3>


                                    <p>
                                        UPI, Card, Net Banking
                                    </p>

                                </div>

                            </label>


                        </div>


                    </div>


                </div>



                {/* =================================
                    RIGHT
                ================================= */}

                <div className="checkout-right">


                    <div className="order-summary-card">


                        <div className="summary-title">

                            <h2>
                                Order Summary
                            </h2>


                            <span>

                                {displayProducts.length}

                                {" "}

                                Item

                            </span>

                        </div>



                        {/* =================================
                            PRODUCTS
                        ================================= */}

                        <div className="checkout-products">


                            {displayProducts.length === 0 ? (

                                <div className="empty-checkout-cart">

                                    🛒

                                    <p>
                                        No Product Found
                                    </p>

                                </div>

                            ) : (

                                displayProducts.map(

                                    (item) => (

                                        <div

                                            className="checkout-product"

                                            key={item._id}

                                        >


                                            <div className="checkout-product-image">


                                                <img

                                                    src={

                                                        getProductImage(

                                                            item.product.image

                                                        )

                                                    }

                                                    alt={
                                                        item.product.name
                                                    }

                                                    onError={(e) => {

                                                        e.target.src =
                                                            "https://via.placeholder.com/150";

                                                    }}

                                                />


                                                <span className="product-quantity">

                                                    {
                                                        item.quantity
                                                    }

                                                </span>


                                            </div>



                                            <div className="checkout-product-info">


                                                <h4>

                                                    {
                                                        item.product.name
                                                    }

                                                </h4>


                                                <p>

                                                    Qty :

                                                    {" "}

                                                    {
                                                        item.quantity
                                                    }

                                                </p>


                                            </div>



                                            <div className="checkout-product-price">

                                                ₹

                                                {

                                                    Number(

                                                        item.product.price

                                                    ) *

                                                    Number(

                                                        item.quantity

                                                    )

                                                }

                                            </div>


                                        </div>

                                    )

                                )

                            )}


                        </div>



                        {/* =================================
                            PRICE DETAILS
                        ================================= */}

                        <div className="price-details">


                            <div className="price-row">

                                <span>
                                    Sub Total
                                </span>


                                <span>

                                    ₹{total}

                                </span>

                            </div>



                            <div className="price-row">

                                <span>
                                    Delivery
                                </span>


                                <span className="free-text">

                                    FREE

                                </span>

                            </div>



                            <div className="price-row">

                                <span>
                                    Discount
                                </span>


                                <span className="discount-text">

                                    - ₹0

                                </span>

                            </div>


                        </div>



                        {/* =================================
                            GRAND TOTAL
                        ================================= */}

                        <div className="grand-total">


                            <div>

                                <span>
                                    Total Amount
                                </span>


                                <small>
                                    Including all taxes
                                </small>

                            </div>


                            <strong>

                                ₹{total}

                            </strong>


                        </div>



                        {/* =================================
                            PLACE ORDER
                        ================================= */}

                        <button

                            className="premium-order-btn"

                            onClick={placeOrder}

                            disabled={

                                loading ||

                                displayProducts.length === 0

                            }

                        >

                            {loading

                                ? "Processing Order..."

                                : `🚀 Place Order ₹${total}`

                            }

                        </button>



                        {/* =================================
                            BENEFITS
                        ================================= */}

                        <div className="checkout-benefits">


                            <div>

                                <span>
                                    🚚
                                </span>

                                <p>
                                    Free Delivery
                                </p>

                            </div>


                            <div>

                                <span>
                                    🔒
                                </span>

                                <p>
                                    Secure Payment
                                </p>

                            </div>


                            <div>

                                <span>
                                    🔄
                                </span>

                                <p>
                                    Easy Returns
                                </p>

                            </div>


                        </div>


                    </div>


                </div>


            </div>


        </div>

    );

};


export default Checkout;