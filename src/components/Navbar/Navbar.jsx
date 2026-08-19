import "./Navbar.css";

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
    FaShoppingCart,
    FaHeart,
    FaUser,
    FaSearch
} from "react-icons/fa";


const Navbar = () => {


    const navigate = useNavigate();


    const [search, setSearch] = useState("");



    const logout = () => {


        localStorage.removeItem("token");

        localStorage.removeItem("user");


        alert("Logout Successfully");


        navigate("/login");


    };





    const handleSearch = () => {


        if(search.trim() !== ""){


            navigate(`/products?search=${search}`);


        }


    };





    const handleKeyPress = (e) => {


        if(e.key === "Enter"){


            handleSearch();


        }


    };





    return (


        <nav className="navbar">



            {/* Logo */}

            <div className="logo">


                <Link to="/home">

                    Rao Shopping

                </Link>


            </div>







            {/* Search */}


            <div className="search-box">


                <input


                    type="text"

                    placeholder="Search Products..."

                    value={search}

                    onChange={(e)=>setSearch(e.target.value)}

                    onKeyDown={handleKeyPress}


                />



                <button onClick={handleSearch}>


                    <FaSearch />


                </button>



            </div>







            {/* Menu */}


            <ul className="nav-links">


                <li>

                    <Link to="/home">

                        Home

                    </Link>

                </li>




                <li>

                    <Link to="/products">

                        Products

                    </Link>

                </li>




                <li>

                    <Link to="/categories">

                        Categories

                    </Link>

                </li>


            </ul>









            {/* Icons */}


            <div className="nav-icons">



                <Link to="/wishlist">


                    <FaHeart />


                </Link>





                <Link to="/cart">


                    <FaShoppingCart />


                </Link>





                <Link to="/profile">


                    <FaUser />


                </Link>






                <button

                    className="logout-btn"

                    onClick={logout}

                >

                    Logout


                </button>



            </div>




        </nav>


    );


};


export default Navbar;