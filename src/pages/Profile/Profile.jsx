
import React, { useEffect, useState } from "react";
import API from "../../services/api";
import "./Profile.css";

const Profile = () => {

    const [profile, setProfile] = useState(null);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const [showEdit, setShowEdit] = useState(false);

    const [name, setName] = useState("");

    const [email, setEmail] = useState("");

    const [mobile, setMobile] = useState("");

    const [profileImage, setProfileImage] = useState(null);

    const [imagePreview, setImagePreview] = useState("");


    // ==================================================
    // IMAGE URL
    // ==================================================

    const getImageUrl = (image) => {

        if (!image) {
            return "";
        }

        // Already complete URL
        if (
            image.startsWith("http://") ||
            image.startsWith("https://")
        ) {
            return image;
        }

        // Remove starting /
        const cleanImage = image.replace(/^\/+/, "");

        // Database value:
        // uploads/profile/filename.jpg

        const imageUrl =
            `http://localhost:3001/${cleanImage}`;

        console.log("FINAL IMAGE URL:", imageUrl);

        return imageUrl;
    };


    // ==================================================
    // GET PROFILE
    // ==================================================

    const getProfile = async () => {

        try {

            setLoading(true);

            setError("");

            const token =
                localStorage.getItem("token");

            console.log("PROFILE TOKEN:", token);


            if (!token) {

                setError("Please login first.");

                return;
            }


            const res = await API.post(
                "/admin/profile/get",
                {}
            );


            console.log(
                "PROFILE RESPONSE:",
                res.data
            );


            if (res.data.success) {

                const user = res.data.data;

                console.log(
                    "PROFILE IMAGE FROM DATABASE:",
                    user.profileImage
                );


                setProfile(user);


                setName(
                    user.name || ""
                );


                setEmail(
                    user.email || ""
                );


                setMobile(
                    user.mobile || ""
                );


                // ===============================
                // PROFILE IMAGE
                // ===============================

                if (user.profileImage) {

                    const imageUrl =
                        getImageUrl(
                            user.profileImage
                        );

                    setImagePreview(
                        imageUrl
                    );

                } else {

                    setImagePreview("");

                }

            } else {

                setError(
                    res.data.message ||
                    "Profile Not Found"
                );

            }


        } catch (error) {

            console.log(
                "PROFILE ERROR:",
                error.response?.data ||
                error.message
            );


            if (
                error.response?.status === 401
            ) {

                setError(
                    "Session expired. Please login again."
                );

            } else {

                setError(
                    error.response?.data?.message ||
                    "Unable to load profile"
                );

            }

        } finally {

            setLoading(false);

        }

    };


    // ==================================================
    // PAGE LOAD
    // ==================================================

    useEffect(() => {

        getProfile();

    }, []);


    // ==================================================
    // IMAGE SELECT
    // ==================================================

    const handleImageChange = (e) => {

        const file =
            e.target.files?.[0];


        if (!file) {
            return;
        }


        // Only images
        if (
            ![
                "image/jpeg",
                "image/jpg",
                "image/png"
            ].includes(file.type)
        ) {

            alert(
                "Only JPG, JPEG and PNG images are allowed."
            );

            return;
        }


        setProfileImage(file);


        // Local preview
        const preview =
            URL.createObjectURL(file);


        setImagePreview(preview);


        console.log(
            "SELECTED IMAGE:",
            file.name
        );

    };


    // ==================================================
    // EDIT PROFILE
    // ==================================================

    const handleEditProfile = async (e) => {

        e.preventDefault();


        try {

            const formData =
                new FormData();


            formData.append(
                "name",
                name
            );


            formData.append(
                "email",
                email
            );


            formData.append(
                "mobile",
                mobile
            );


            // ===============================
            // IMAGE
            // ===============================

            if (profileImage) {

                formData.append(
                    "profileImage",
                    profileImage
                );

            }


            console.log(
                "UPLOADING IMAGE:",
                profileImage
                    ? profileImage.name
                    : "No new image"
            );


            const res =
                await API.post(
                    "/admin/profile/edit",
                    formData
                );


            console.log(
                "EDIT PROFILE RESPONSE:",
                res.data
            );


            if (res.data.success) {

                alert(
                    "Profile Updated Successfully"
                );


                const updatedUser =
                    res.data.data;


                setProfile(
                    updatedUser
                );


                setName(
                    updatedUser.name || ""
                );


                setEmail(
                    updatedUser.email || ""
                );


                setMobile(
                    updatedUser.mobile || ""
                );


                setShowEdit(false);


                setProfileImage(null);


                // ===============================
                // UPDATED IMAGE
                // ===============================

                if (
                    updatedUser.profileImage
                ) {

                    const imageUrl =
                        getImageUrl(
                            updatedUser.profileImage
                        );


                    setImagePreview(
                        imageUrl
                    );

                } else {

                    setImagePreview("");

                }

            } else {

                alert(
                    res.data.message ||
                    "Profile Update Failed"
                );

            }


        } catch (error) {

            console.log(
                "EDIT PROFILE ERROR:",
                error.response?.data ||
                error.message
            );


            alert(
                error.response?.data?.message ||
                "Profile Update Failed"
            );

        }

    };


    // ==================================================
    // LOADING
    // ==================================================

    if (loading) {

        return (

            <div className="profile-page">

                <div className="profile-container">

                    <div className="profile-card">

                        <h2>
                            Loading Profile...
                        </h2>

                    </div>

                </div>

            </div>

        );

    }


    // ==================================================
    // ERROR
    // ==================================================

    if (error) {

        return (

            <div className="profile-page">

                <div className="profile-container">

                    <div className="profile-card profile-error">

                        <h2>
                            Profile Not Found
                        </h2>


                        <p>
                            {error}
                        </p>


                        <button
                            className="profile-login-btn"
                            onClick={() =>
                                window.location.href =
                                    "/login"
                            }
                        >
                            Login Again
                        </button>

                    </div>

                </div>

            </div>

        );

    }


    // ==================================================
    // PROFILE UI
    // ==================================================

    return (

        <div className="profile-page">

            <div className="profile-container">

                <div className="profile-card">


                    {/* =================================
                        TOP
                    ================================= */}

                    <div className="profile-top">


                        {/* PROFILE IMAGE */}

                        <div className="profile-avatar">

                            {imagePreview ? (

                                <img
                                    src={imagePreview}
                                    alt="Profile"
                                    className="profile-avatar-image"

                                    onLoad={() => {

                                        console.log(
                                            "PROFILE IMAGE LOADED:",
                                            imagePreview
                                        );

                                    }}

                                    onError={(e) => {

                                        console.log(
                                            "PROFILE IMAGE ERROR:",
                                            imagePreview
                                        );

                                        e.target.style.display =
                                            "none";

                                    }}
                                />

                            ) : (

                                <span>
                                    👤
                                </span>

                            )}

                        </div>


                        <div>

                            <span className="profile-subtitle">
                                MY ACCOUNT
                            </span>


                            <h1>
                                My Profile
                            </h1>


                            <p>
                                Manage your personal
                                account information.
                            </p>

                        </div>

                    </div>


                    <div className="profile-divider"></div>


                    {/* =================================
                        PROFILE INFORMATION
                    ================================= */}

                    <div className="profile-info-grid">


                        <div className="profile-info-box">

                            <span>
                                Full Name
                            </span>

                            <strong>
                                {profile?.name ||
                                    "User"}
                            </strong>

                        </div>


                        <div className="profile-info-box">

                            <span>
                                Email
                            </span>

                            <strong>
                                {profile?.email ||
                                    "No Email"}
                            </strong>

                        </div>


                        <div className="profile-info-box">

                            <span>
                                Mobile Number
                            </span>

                            <strong>
                                {profile?.mobile ||
                                    "No Mobile"}
                            </strong>

                        </div>


                        <div className="profile-info-box">

                            <span>
                                Account Status
                            </span>

                            <strong className="active-status">
                                ● Active
                            </strong>

                        </div>

                    </div>


                    {/* =================================
                        EDIT BUTTON
                    ================================= */}

                    <button
                        className="profile-edit-btn"
                        onClick={() =>
                            setShowEdit(true)
                        }
                    >
                        ✏️ Edit Profile
                    </button>


                    {/* =================================
                        EDIT FORM
                    ================================= */}

                    {showEdit && (

                        <div className="profile-edit-section">

                            <h2>
                                Edit Profile
                            </h2>


                            <form
                                onSubmit={
                                    handleEditProfile
                                }
                            >


                                {/* =========================
                                    PROFILE IMAGE
                                ========================= */}

                                <div className="profile-image-upload">


                                    <div className="edit-image-preview">

                                        {imagePreview ? (

                                            <img
                                                src={
                                                    imagePreview
                                                }
                                                alt="Profile Preview"
                                                className="profile-avatar-image"

                                                onError={() => {

                                                    console.log(
                                                        "EDIT IMAGE ERROR:",
                                                        imagePreview
                                                    );

                                                }}
                                            />

                                        ) : (

                                            <span>
                                                👤
                                            </span>

                                        )}

                                    </div>


                                    <label
                                        htmlFor="profileImage"
                                        className="upload-image-btn"
                                    >
                                        Change Photo
                                    </label>


                                    <input
                                        id="profileImage"
                                        type="file"
                                        accept="image/jpeg,image/jpg,image/png"
                                        onChange={
                                            handleImageChange
                                        }
                                        hidden
                                    />

                                </div>


                                {/* =========================
                                    NAME
                                ========================= */}

                                <label>
                                    Full Name
                                </label>


                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) =>
                                        setName(
                                            e.target.value
                                        )
                                    }
                                    placeholder="Enter your name"
                                />


                                {/* =========================
                                    EMAIL
                                ========================= */}

                                <label>
                                    Email
                                </label>


                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) =>
                                        setEmail(
                                            e.target.value
                                        )
                                    }
                                    placeholder="Enter your email"
                                />


                                {/* =========================
                                    MOBILE
                                ========================= */}

                                <label>
                                    Mobile Number
                                </label>


                                <input
                                    type="text"
                                    value={mobile}
                                    onChange={(e) =>
                                        setMobile(
                                            e.target.value
                                        )
                                    }
                                    placeholder="Enter mobile number"
                                />


                                {/* =========================
                                    BUTTONS
                                ========================= */}

                                <div className="edit-profile-buttons">


                                    <button
                                        type="submit"
                                        className="save-profile-btn"
                                    >
                                        Save Changes
                                    </button>


                                    <button
                                        type="button"
                                        className="cancel-profile-btn"
                                        onClick={() => {

                                            setShowEdit(
                                                false
                                            );

                                            setProfileImage(
                                                null
                                            );

                                            // Restore old image
                                            if (
                                                profile?.profileImage
                                            ) {

                                                setImagePreview(
                                                    getImageUrl(
                                                        profile.profileImage
                                                    )
                                                );

                                            }

                                        }}
                                    >
                                        Cancel
                                    </button>


                                </div>

                            </form>

                        </div>

                    )}

                </div>

            </div>

        </div>

    );

};

export default Profile;
