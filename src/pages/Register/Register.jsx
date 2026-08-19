import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../services/api";
import "./Register.css";

const Register = () => {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        mobile: "",
        password: "",
        confirmPassword: ""
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (formData.password !== formData.confirmPassword) {
            alert("Password and Confirm Password do not match");
            return;
        }

        if (formData.mobile.length !== 10) {
            alert("Mobile number must be 10 digits");
            return;
        }

        try {

            setLoading(true);

            const res = await API.post("/admin/register", {
                name: formData.name,
                email: formData.email,
                mobile: formData.mobile,
                password: formData.password
            });

            alert(res.data.message || "Registration successful");

            navigate("/login");

        } catch (error) {

            console.log(error);

            alert(
                error.response?.data?.message ||
                "Registration failed"
            );

        } finally {

            setLoading(false);

        }
    };

    return (

        <div className="register-page">

            <div className="register-card">

                <div className="register-left">

                    <div className="register-logo">
                        R
                    </div>

                    <h1>Create Account</h1>

                    <p>
                        Register now and start shopping with us.
                    </p>

                </div>


                <div className="register-right">

                    <h2>Register</h2>

                    <p className="register-subtitle">
                        Create your new account
                    </p>


                    <form onSubmit={handleSubmit}>

                        <div className="input-group">

                            <label>Full Name</label>

                            <input
                                type="text"
                                name="name"
                                placeholder="Enter your full name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />

                        </div>


                        <div className="input-group">

                            <label>Email</label>

                            <input
                                type="email"
                                name="email"
                                placeholder="Enter your email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />

                        </div>


                        <div className="input-group">

                            <label>Mobile Number</label>

                            <input
                                type="tel"
                                name="mobile"
                                placeholder="Enter 10 digit mobile number"
                                value={formData.mobile}
                                onChange={handleChange}
                                maxLength="10"
                                onChangeCapture={(e) => {
                                    e.target.value = e.target.value.replace(/\D/g, "");
                                }}
                                required
                            />

                        </div>


                        <div className="input-group">

                            <label>Password</label>

                            <input
                                type="password"
                                name="password"
                                placeholder="Enter password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />

                        </div>


                        <div className="input-group">

                            <label>Confirm Password</label>

                            <input
                                type="password"
                                name="confirmPassword"
                                placeholder="Confirm password"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                required
                            />

                        </div>


                        <button
                            type="submit"
                            className="register-btn"
                            disabled={loading}
                        >

                            {loading ? "Creating Account..." : "Create Account"}

                        </button>

                    </form>


                    <div className="login-link">

                        Already have an account?

                        <span onClick={() => navigate("/login")}>
                            Login
                        </span>

                    </div>

                </div>

            </div>

        </div>

    );
};

export default Register;