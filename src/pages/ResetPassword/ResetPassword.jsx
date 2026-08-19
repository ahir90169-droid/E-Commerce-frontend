import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../services/api";
import "./ResetPassword.css";


const ResetPassword = () => {


    const navigate = useNavigate();



    const [password,setPassword] = useState("");




    const resetPassword = async()=>{


        try{


            const email = localStorage.getItem(
                "resetEmail"
            );



            const res = await API.post(

                "/admin/auth/resetPassword",

                {
                    email,
                    password
                }

            );



            alert(res.data.message);



            localStorage.removeItem(
                "resetEmail"
            );



            navigate("/login");



        }catch(error){


            alert(

                error.response?.data?.message ||

                "Password update failed"

            );


        }


    };




    return (


        <div className="reset-page">


            <div className="reset-card">



                <div className="reset-logo">

                    🔑

                </div>




                <h2>

                    Create New Password

                </h2>




                <p>

                    Enter your new password

                </p>




                <input


                    type="password"

                    placeholder="New Password"

                    value={password}

                    onChange={(e)=>setPassword(e.target.value)}

                />





                <button onClick={resetPassword}>

                    Reset Password

                </button>



            </div>


        </div>


    );


};


export default ResetPassword;