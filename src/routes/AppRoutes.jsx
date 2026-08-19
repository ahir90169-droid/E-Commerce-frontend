
import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from "react-router-dom";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// ============================================
// PAGES
// ============================================

import Home from "../pages/Home/Home";

import Login from "../pages/Login/Login";

import Register from "../pages/Register/Register";

import Products from "../pages/Products/Products";

import ProductDetails from "../pages/ProductDetails/ProductDetails";

import Categories from "../pages/Categories/Categories";

import Cart from "../pages/Cart/Cart";

import Checkout from "../pages/Checkout/Checkout";

import MyOrders from "../pages/MyOrders/MyOrders";

import Wishlist from "../pages/Wishlist/Wishlist";

import Profile from "../pages/Profile/Profile";

import ForgotPassword from "../pages/ForgotPassword/ForgotPassword";

import VerifyOTP from "../pages/VerifyOTP/VerifyOTP";

import ResetPassword from "../pages/ResetPassword/ResetPassword";

// ============================================
// PROTECTED ROUTE
// ============================================

import ProtectedRoute from "./ProtectedRoute";


const AppRoutes = () => {

    return (

        <BrowserRouter>

            <Routes>


                {/* =========================================
                    DEFAULT ROUTE
                ========================================== */}

                <Route

                    path="/"

                    element={

                        <Navigate

                            to="/register"

                            replace

                        />

                    }

                />


                {/* =========================================
                    PUBLIC ROUTES
                ========================================== */}

                <Route

                    path="/login"

                    element={<Login />}

                />


                <Route

                    path="/register"

                    element={<Register />}

                />


                <Route

                    path="/forgot-password"

                    element={<ForgotPassword />}

                />


                <Route

                    path="/verify-otp"

                    element={<VerifyOTP />}

                />


                <Route

                    path="/reset-password"

                    element={<ResetPassword />}

                />


                {/* =========================================
                    HOME
                ========================================== */}

                <Route

                    path="/home"

                    element={

                        <ProtectedRoute>

                            <Home />

                        </ProtectedRoute>

                    }

                />


                {/* =========================================
                    PRODUCTS
                ========================================== */}

                <Route

                    path="/products"

                    element={

                        <ProtectedRoute>

                            <Products />

                        </ProtectedRoute>

                    }

                />


                {/* =========================================
                    PRODUCT DETAILS
                ========================================== */}

                <Route

                    path="/product/:id"

                    element={

                        <ProtectedRoute>

                            <ProductDetails />

                        </ProtectedRoute>

                    }

                />


                {/* =========================================
                    CATEGORIES
                ========================================== */}

                <Route

                    path="/categories"

                    element={

                        <ProtectedRoute>

                            <Categories />

                        </ProtectedRoute>

                    }

                />


                {/* =========================================
                    CART
                ========================================== */}

                <Route

                    path="/cart"

                    element={

                        <ProtectedRoute>

                            <Cart />

                        </ProtectedRoute>

                    }

                />


                {/* =========================================
                    CHECKOUT
                ========================================== */}

                <Route

                    path="/checkout"

                    element={

                        <ProtectedRoute>

                            <Checkout />

                        </ProtectedRoute>

                    }

                />


                {/* =========================================
                    MY ORDERS
                ========================================== */}

                <Route

                    path="/my-orders"

                    element={

                        <ProtectedRoute>

                            <MyOrders />

                        </ProtectedRoute>

                    }

                />


                {/* =========================================
                    WISHLIST
                ========================================== */}

                <Route

                    path="/wishlist"

                    element={

                        <ProtectedRoute>

                            <Wishlist />

                        </ProtectedRoute>

                    }

                />


                {/* =========================================
                    PROFILE
                ========================================== */}

                <Route

                    path="/profile"

                    element={

                        <ProtectedRoute>

                            <Profile />

                        </ProtectedRoute>

                    }

                />


                {/* =========================================
                    WRONG URL
                ========================================== */}

                <Route

                    path="*"

                    element={

                        <Navigate

                            to="/login"

                            replace

                        />

                    }

                />

            </Routes>


            {/* =========================================
                TOAST
            ========================================== */}

            <ToastContainer

                position="top-right"

                autoClose={2500}

                hideProgressBar={false}

                newestOnTop={true}

                closeOnClick={true}

                pauseOnHover={true}

                draggable={true}

                theme="light"

            />

        </BrowserRouter>

    );

};


export default AppRoutes;
