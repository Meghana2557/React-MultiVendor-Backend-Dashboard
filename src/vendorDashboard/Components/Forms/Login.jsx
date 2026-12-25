
import React, { useState } from "react";
import { api_url } from "../../data/apiPath";

const Login = ({ showWelcomeHandler }) => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const loginHandler = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const response = await fetch(`${api_url}/vendor/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email: email.trim(),
                    password
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || data.error || "Login failed");
            }

            // Save authentication details
            localStorage.setItem("loginToken", data.token);
            localStorage.removeItem("firmId");
            localStorage.removeItem("firmName");

            // Fetch vendor and firm details only after successful login
            
const vendorResponse = await fetch(
    `${api_url}/vendor/single/${data.vendorId}`,
    {
        headers: {
            token: data.token
        }
    }
);
            if (vendorResponse.ok) {
                const vendorData = await vendorResponse.json();

                if (vendorData.vendorFirmId) {
                    localStorage.setItem("firmId", vendorData.vendorFirmId);

                    const firmName = vendorData.vendor?.firm?.[0]?.firmName;

                    if (firmName) {
                        localStorage.setItem("firmName", firmName);
                    }
                }
            }

            setEmail("");
            setPassword("");

            alert("Logged in successfully!");
            showWelcomeHandler();

        } catch (error) {
            console.error("Login error:", error);
            setError(error.message || "Unable to log in. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="loginSection">
            <form className="authForm" onSubmit={loginHandler}>
                <h3>Vendor Login</h3>

                {error && <p className="formError">{error}</p>}

                <label htmlFor="loginEmail">Email</label>
                <input
                    type="email"
                    id="loginEmail"
                    name="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                />

                <label htmlFor="loginPassword">Password</label>
                <input
                    type="password"
                    id="loginPassword"
                    name="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    required
                />

                <div className="btn">
                    <button type="submit" disabled={loading}>
                        {loading ? "Logging in..." : "Login"}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default Login;