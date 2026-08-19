import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../services/api";
import "./VerifyOTP.css";


const VerifyOTP = () => {


    const navigate = useNavigate();


    const [otp,setOtp] = useState("");



    const verifyOTP = async()=>{


        try{


            const email = localStorage.getItem(
                "resetEmail"
            );



            const res = await API.post(

                "/admin/auth/verifyForgotPasswordOtp",

                {
                    email,
                    otp
                }

            );



            alert(res.data.message);



            navigate("/reset-password");



        }catch(error){


            alert(

                error.response?.data?.message ||

                "Invalid OTP"

            );


        }


    };



    return (


        <div className="otp-page">


            <div className="otp-card">



                <div className="otp-logo">

                    🔢

                </div>



                <h2>

                    Verify OTP

                </h2>



                <p>

                    Enter the OTP sent to your email

                </p>




                <input


                    type="text"

                    placeholder="Enter OTP"

                    value={otp}

                    onChange={(e)=>setOtp(e.target.value)}

                />




                <button onClick={verifyOTP}>

                    Verify OTP

                </button>



            </div>


        </div>


    );


};


export default VerifyOTP;