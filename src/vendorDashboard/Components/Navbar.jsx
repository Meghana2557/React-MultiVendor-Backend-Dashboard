
import React from "react";

const Navbar = ({
    showLoginHandler,
    showRegisterHandler,
    showLogout,
    logOutHandler
}) => {
    const firmName = localStorage.getItem("firmName");

    return (
        <header className="navSection">
            <div className="company">
                <span className="brandMark"></span>
                <span>Restaurant Dashboard</span>
            </div>

            <div className="firmName">
                {showLogout && firmName && (
                    <h4>Welcome, {firmName} 👋</h4>
                )}
            </div>

            <div className="userAuth">
                {!showLogout ? (
                    <>
                        <button type="button" onClick={showLoginHandler}>
                            Login
                        </button>

                        <span>/</span>

                        <button type="button" onClick={showRegisterHandler}>
                            Register
                        </button>
                    </>
                ) : (
                    <button type="button" onClick={logOutHandler}>
                        Logout
                    </button>
                )}
            </div>
        </header>
    );
};

export default Navbar;