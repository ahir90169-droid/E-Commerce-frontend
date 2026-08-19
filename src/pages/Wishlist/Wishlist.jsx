
import React from "react";
import "./Wishlist.css";

const Wishlist = () => {

    return (

        <div className="wishlist-page">

            <div className="wishlist-container">

                <div className="wishlist-header">

                    <div>

                        <span className="wishlist-subtitle">
                            YOUR COLLECTION
                        </span>

                        <h1>
                            My Wishlist
                        </h1>

                        <p>
                            Save your favorite products and find them
                            whenever you're ready to shop.
                        </p>

                    </div>

                    <div className="wishlist-icon">
                        ♡
                    </div>

                </div>


                <div className="wishlist-empty">

                    <div className="empty-heart">
                        ♡
                    </div>

                    <h2>
                        Your Wishlist is Empty
                    </h2>

                    <p>
                        You haven't added any products to your wishlist yet.
                        Start exploring and save the products you love.
                    </p>

                    <button
                        className="wishlist-shop-btn"
                        onClick={() => {
                            window.location.href = "/products";
                        }}
                    >
                        Explore Products
                    </button>

                </div>

            </div>

        </div>

    );

};

export default Wishlist;
