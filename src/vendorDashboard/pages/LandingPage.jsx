
import React, { useState } from "react";

import Navbar from "../Components/Navbar";
import Sidebar from "../Components/Sidebar";

import Login from "../Components/Forms/Login";
import Register from "../Components/Forms/Register";
import AddFirm from "../Components/Forms/AddFirm";
import AddProduct from "../Components/Forms/AddProduct";

import Welcome from "../Components/Welcome";
import AllProducts from "../Components/AllProducts";

const LandingPage = () => {
    const [isLoggedIn, setIsLoggedIn] = useState(
        () => Boolean(localStorage.getItem("loginToken"))
    );

    const [hasFirm, setHasFirm] = useState(
        () => Boolean(localStorage.getItem("firmId"))
    );

    const [activeView, setActiveView] = useState(
        () => localStorage.getItem("loginToken") ? "welcome" : null
    );

    const logOutHandler = () => {
        const confirmLogout = window.confirm(
            "Are you sure you want to log out?"
        );

        if (!confirmLogout) {
            return;
        }

        localStorage.removeItem("loginToken");
        localStorage.removeItem("firmId");
        localStorage.removeItem("firmName");

        setIsLoggedIn(false);
        setHasFirm(false);
        setActiveView(null);
    };

    const showLoginHandler = () => {
        setActiveView("login");
    };

    const showRegisterHandler = () => {
        setActiveView("register");
    };

    const showWelcomeHandler = () => {
        setIsLoggedIn(true);
        setHasFirm(Boolean(localStorage.getItem("firmId")));
        setActiveView("welcome");
    };

    const showAddFirmHandler = () => {
        if (!isLoggedIn) {
            alert("Please log in first.");
            setActiveView("login");
            return;
        }

        if (hasFirm) {
            alert("You have already added your firm.");
            return;
        }

        setActiveView("addFirm");
    };

    const showAddProductHandler = () => {
        if (!isLoggedIn) {
            alert("Please log in first.");
            setActiveView("login");
            return;
        }

        if (!hasFirm) {
            alert("Please add your firm before adding products.");
            setActiveView("addFirm");
            return;
        }

        setActiveView("addProduct");
    };

    const showAllProductsHandler = () => {
        if (!isLoggedIn) {
            alert("Please log in first.");
            setActiveView("login");
            return;
        }

        if (!hasFirm) {
            alert("Please add your firm first.");
            setActiveView("addFirm");
            return;
        }

        setActiveView("allProducts");
    };

    const handleFirmAdded = () => {
        setHasFirm(true);
        setActiveView("welcome");
    };

    return (
        <section className="landingSection">
            <Navbar
                showLoginHandler={showLoginHandler}
                showRegisterHandler={showRegisterHandler}
                showLogout={isLoggedIn}
                logOutHandler={logOutHandler}
            />

            <div className="collection">
                {isLoggedIn && (
                    <Sidebar
                        showaddFirmHandler={showAddFirmHandler}
                        showaddProductHandler={showAddProductHandler}
                        showallproductsHandler={showAllProductsHandler}
                        showFirmTitle={!hasFirm}
                    />
                )}

                <main className="dashboardContent">
                    {activeView === "login" && (
                        <Login showWelcomeHandler={showWelcomeHandler} />
                    )}

                    {activeView === "register" && (
                        <Register showLoginHandler={showLoginHandler} />
                    )}

                    {activeView === "welcome" && isLoggedIn && (
                        <Welcome />
                    )}

                    {activeView === "addFirm" && isLoggedIn && (
                        <AddFirm onFirmAdded={handleFirmAdded} />
                    )}

                    {activeView === "addProduct" && isLoggedIn && hasFirm && (
                        <AddProduct />
                    )}

                    {activeView === "allProducts" && isLoggedIn && hasFirm && (
                        <AllProducts />
                    )}
                </main>
            </div>
        </section>
    );
};

export default LandingPage;