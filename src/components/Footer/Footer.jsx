
import "./Footer.css";

import {
    FaFacebook,
    FaInstagram,
    FaTwitter,
    FaYoutube
} from "react-icons/fa";

import { Link } from "react-router-dom";


const Footer = () => {

    return (

        <footer className="footer">

            <div className="footer-container">


                {/* =========================
                    COMPANY
                ========================= */}

                <div className="footer-box">

                    <h2>
                        Rao Shopping
                    </h2>

                    <p>
                        Your One Stop Online Shopping Destination.
                    </p>

                </div>



                {/* =========================
                    QUICK LINKS
                ========================= */}

                <div className="footer-box">

                    <h3>
                        Quick Links
                    </h3>


                    <Link to="/home">
                        Home
                    </Link>


                    <Link to="/products">
                        Products
                    </Link>


                    <Link to="/categories">
                        Categories
                    </Link>


                    <Link to="/cart">
                        Cart
                    </Link>

                </div>



                {/* =========================
                    CUSTOMER
                ========================= */}

                <div className="footer-box">

                    <h3>
                        Customer
                    </h3>


                    <Link to="/login">
                        Login
                    </Link>


                    <Link to="/register">
                        Register
                    </Link>


                    <Link to="/my-orders">
                        My Orders
                    </Link>


                    <Link to="/profile">
                        Profile
                    </Link>

                </div>



                {/* =========================
                    SOCIAL MEDIA
                ========================= */}

                <div className="footer-box">

                    <h3>
                        Follow Us
                    </h3>


                    <div className="social-icons">

                        <FaFacebook />

                        <FaInstagram />

                        <FaTwitter />

                        <FaYoutube />

                    </div>

                </div>


            </div>



            <hr />


            <p className="copyright">

                © 2026 Rao Shopping. All Rights Reserved.

            </p>


        </footer>

    );

};


export default Footer;
