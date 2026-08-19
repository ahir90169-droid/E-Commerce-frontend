import "./Login.css";

import {
    FaEnvelope,
    FaLock,
    FaEye,
    FaEyeSlash,
    FaGoogle,
    FaFacebookF,
    FaArrowRight
} from "react-icons/fa";

import { BsBag } from "react-icons/bs";

import { useNavigate } from "react-router-dom";
import { useState } from "react";

import API from "../../services/api";


const Login = () => {


    const navigate = useNavigate();


    const [showPassword, setShowPassword] = useState(false);



    const [form, setForm] = useState({

        email: "",

        password: ""

    });





    const handleChange = (e) => {


        setForm({

            ...form,

            [e.target.name]: e.target.value

        });


    };







    const handleLogin = async () => {


        try {


            const res = await API.post(

                "/admin/auth/user-login",

                form

            );



            if (res.data.success) {



                localStorage.setItem(

                    "token",

                    res.data.token

                );



                localStorage.setItem(

                    "user",

                    JSON.stringify(res.data.data)

                );



                alert("Login Successfully");



                // Login ke baad Home page open hoga

                navigate("/home");


            }



        } catch (error) {



            alert(

                error.response?.data?.message ||

                "Login Failed"

            );


        }


    };







    return (


        <div className="premium-login">



            <div className="circle1"></div>

            <div className="circle2"></div>

            <div className="circle3"></div>





            {/* Left Side */}


            <div className="left-side">


                <h4>

                    Welcome Back

                </h4>



                <h1>

                    Discover <br />

                    The Best <br />

                    <span>

                        Shopping

                    </span>

                    <br />

                    Experience

                </h1>



                <div className="gold-line"></div>



                <p>

                    Login to explore amazing deals,

                    track your orders and enjoy

                    a seamless shopping experience.

                </p>



                <div className="shopping-cart-box">


                    <BsBag className="bag-icon" />


                </div>



            </div>







            {/* Right Side */}



            <div className="right-side">



                <div className="login-card">



                    <div className="logo-circle">


                        <BsBag />


                    </div>





                    <h2>

                        Login

                    </h2>



                    <span>

                        Please sign in to your account

                    </span>







                    <label>

                        Email Address

                    </label>




                    <div className="input-box">



                        <FaEnvelope />



                        <input


                            type="email"


                            name="email"


                            placeholder="Enter your email"



                            value={form.email}



                            onChange={handleChange}



                        />


                    </div>







                    <label>

                        Password

                    </label>




                    <div className="input-box">



                        <FaLock />



                        <input


                            type={showPassword ? "text" : "password"}



                            name="password"



                            placeholder="Enter your password"



                            value={form.password}



                            onChange={handleChange}



                        />




                        {

                            showPassword ? (



                                <FaEyeSlash

                                    className="eye-icon"

                                    onClick={() => setShowPassword(false)}

                                />



                            ) : (



                                <FaEye

                                    className="eye-icon"

                                    onClick={() => setShowPassword(true)}

                                />



                            )


                        }



                    </div>







                    <div className="forgot-box">


                        <span

                            onClick={() => navigate("/forgot-password")}

                        >

                            Forgot Password?

                        </span>


                    </div>







                    <button


                        className="login-btn"



                        onClick={handleLogin}


                    >


                        Login


                        <FaArrowRight />


                    </button>








                    <div className="or-box">


                        <div></div>


                        <span>

                            OR CONTINUE WITH

                        </span>


                        <div></div>


                    </div>







                    <div className="social-login">



                        <button type="button">


                            <FaGoogle />


                            Google


                        </button>





                        <button type="button">


                            <FaFacebookF />


                            Facebook


                        </button>



                    </div>







                    <p className="register-text">


                        Don't have an account?



                        <span

                            onClick={() => navigate("/register")}

                        >

                            Register

                        </span>



                    </p>





                </div>



            </div>



        </div>


    );


};


export default Login;