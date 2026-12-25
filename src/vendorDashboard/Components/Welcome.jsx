
import React from "react";

const Welcome = () => {
    const firmName = localStorage.getItem("firmName");

    return (
        <section className="welcomeSection">
            <h2>Welcome to your Dashboard 👋</h2>

            {firmName ? (
                <p>
                    Manage your products and restaurant details for{" "}
                    <strong>{firmName}</strong>.
                </p>
            ) : (
                <p>
                    Your account is ready! Start by adding your restaurant firm.
                </p>
            )}
        </section>
    );
};

export default Welcome;