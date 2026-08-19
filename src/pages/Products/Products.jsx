import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";

import API from "../../services/api";
import Navbar from "../../components/Navbar/Navbar";

import "./Products.css";


const Products = () => {

    const navigate = useNavigate();


    const [products, setProducts] = useState([]);

    const [loading, setLoading] = useState(true);


    const [searchParams] = useSearchParams();

    const search = searchParams.get("search") || "";



    // =====================================
    // IMAGE URL
    // =====================================

    const getImageUrl = (image) => {

        if (!image) {

            return "https://via.placeholder.com/300";

        }


        // Agar already full URL hai
        if (image.startsWith("http")) {

            return image;

        }


        // New products
        // uploads/products/image.png

        if (image.startsWith("uploads/")) {

            return `http://localhost:3001/${image}`;

        }


        // Old products
        // image.png

        return `http://localhost:3001/uploads/products/${image}`;

    };



    // =====================================
    // Get All Products
    // =====================================

    const getProducts = async () => {

        try {

            setLoading(true);


            const res = await API.post(
                "/product/all"
            );


            console.log(
                "PRODUCT DATA:",
                res.data
            );


            if (res.data.success) {

                setProducts(
                    res.data.data || []
                );

            } else {

                setProducts([]);

            }


        } catch (error) {

            console.log(
                "PRODUCT ERROR:",
                error.response?.data ||
                error.message
            );


            setProducts([]);

        } finally {

            setLoading(false);

        }

    };



    useEffect(() => {

        getProducts();

    }, []);



    // =====================================
    // Search
    // =====================================

    const filteredProducts =
        products.filter((product) =>

            product.name
                ?.toLowerCase()
                .includes(
                    search.toLowerCase()
                )

        );



    // =====================================
    // UI
    // =====================================

    return (

        <>

            <Navbar />


            <div className="products-page">


                <h1>
                    All Products
                </h1>



                {loading ? (

                    <h2>
                        Loading Products...
                    </h2>

                ) : filteredProducts.length > 0 ? (


                    <div className="product-grid">


                        {filteredProducts.map(
                            (product) => (

                                <div
                                    className="product-card"
                                    key={product._id}
                                >


                                    <img

                                        src={getImageUrl(
                                            product.image
                                        )}

                                        alt={product.name}

                                        className="product-image"

                                        onError={(e) => {

                                            e.target.src =
                                                "https://via.placeholder.com/300";

                                        }}

                                    />


                                    <h3>
                                        {product.name}
                                    </h3>


                                    <p>
                                        ₹ {product.price}
                                    </p>


                                    <button

                                        className="view-btn"

                                        onClick={() =>
                                            navigate(
                                                `/product/${product._id}`
                                            )
                                        }

                                    >

                                        View Details

                                    </button>


                                </div>

                            )
                        )}


                    </div>


                ) : (

                    <h2>
                        No Product Found
                    </h2>

                )}


            </div>

        </>

    );

};


export default Products;