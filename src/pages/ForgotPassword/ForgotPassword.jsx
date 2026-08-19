import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../services/api";
import "./ForgotPassword.css";


const ForgotPassword = () => {


    const navigate = useNavigate();


    const [email,setEmail] = useState("");



    const sendOTP = async () => {


        try {


            const res = await API.post(
                "/admin/auth/forgotPassword",
                {
                    email
                }
            );


            alert(res.data.message);



            localStorage.setItem(
                "resetEmail",
                email
            );



            navigate("/verify-otp");



        } catch(error){


            alert(

                error.response?.data?.message ||

                "Email not found"

            );


        }


    };



    return (


        <div className="forgot-page">


            <div className="forgot-card">


                <div className="forgot-logo">

                    🔐

                </div>



                <h2>

                    Forgot Password

                </h2>



                <p>

                    Enter your registered email

                </p>



                <input

                    type="email"

                    placeholder="Enter Email Address"

                    value={email}

                    onChange={(e)=>setEmail(e.target.value)}

                />



                <button onClick={sendOTP}>

                    Send OTP

                </button>


            </div>


        </div>


    );

};


export default ForgotPassword;