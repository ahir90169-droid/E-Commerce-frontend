
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../../components/Navbar/Navbar";
import Banner from "../../components/Banner/Banner";
import Footer from "../../components/Footer/Footer";

import API from "../../services/api";

import "./Home.css";

const Home = () => {

    const navigate = useNavigate();

    const [products, setProducts] = useState([]);


    // =====================================
    // Image URL
    // =====================================

    const getImageUrl = (image) => {

        // Agar image nahi hai
        if (!image) {

            return "https://via.placeholder.com/300";

        }


        // Agar already complete URL hai
        if (image.startsWith("http")) {

            return image;

        }


        // New products
        // Database:
        // uploads/products/filename.png

        if (image.startsWith("uploads/")) {

            return `http://localhost:3001/${image}`;

        }


        // Old products
        // Database:
        // filename.png

        return `http://localhost:3001/uploads/products/${image}`;

    };


    // =====================================
    // Get Products
    // =====================================

    const getProducts = async () => {

        try {

            const res = await API.post("/product/all");

            console.log("HOME PRODUCTS:", res.data);

            setProducts(res.data.data || []);

        } catch (error) {

            console.log(
                "HOME PRODUCT ERROR:",
                error.response?.data || error.message
            );

            setProducts([]);

        }

    };


    // =====================================
    // Load Products
    // =====================================

    useEffect(() => {

        getProducts();

    }, []);


    return (

        <>

            <Navbar />

            <Banner />


            <main className="home">


                {/* ================================
                    Categories
                ================================= */}

                <section className="section">

                    <h2 className="section-title">

                        Shop By Category

                    </h2>


                    <div className="category-grid">


                        <div className="category-card">

                            <span>👕</span>

                            <h3>
                                Fashion
                            </h3>

                        </div>


                        <div className="category-card">

                            <span>💻</span>

                            <h3>
                                Electronics
                            </h3>

                        </div>


                        <div className="category-card">

                            <span>👟</span>

                            <h3>
                                Shoes
                            </h3>

                        </div>


                        <div className="category-card">

                            <span>📱</span>

                            <h3>
                                Mobiles
                            </h3>

                        </div>


                    </div>

                </section>



                {/* ================================
                    Products
                ================================= */}

                <section className="section">


                    <h2 className="section-title">

                        Featured Products

                    </h2>



                    <div className="product-grid">


                        {

                            products.length > 0 ?


                                products.map((item) => (


                                    <div

                                        className="product-card"

                                        key={item._id}

                                    >


                                        {/* Product Image */}

                                        <img

                                            src={getImageUrl(item.image)}

                                            alt={item.name}

                                            onError={(e) => {

                                                e.target.src =
                                                    "https://via.placeholder.com/300";

                                            }}

                                        />


                                        {/* Product Name */}

                                        <h3>

                                            {item.name}

                                        </h3>


                                        {/* Product Price */}

                                        <p className="price">

                                            ₹{item.price}

                                        </p>


                                        {/* View Details */}

                                        <button

                                            className="view-btn"

                                            onClick={() =>
                                                navigate(
                                                    `/product/${item._id}`
                                                )
                                            }

                                        >

                                            View Details

                                        </button>


                                    </div>


                                ))


                                :


                                <h2>

                                    No Products Found

                                </h2>

                        }


                    </div>


                </section>



                {/* ================================
                    Offer
                ================================= */}

                <section className="offer-section">


                    <h2>

                        🔥 Today's Special Offer

                    </h2>


                    <p>

                        Flat <strong>50% OFF</strong> on selected products.

                    </p>


                    <button className="offer-btn">

                        Explore Offers

                    </button>


                </section>


            </main>


            <Footer />

        </>

    );

};


export default Home;

