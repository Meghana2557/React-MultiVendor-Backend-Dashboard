
import React, { useState } from "react";
import { api_url } from "../../data/apiPath";

const Register = ({ showLoginHandler }) => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const response = await fetch(`${api_url}/vendor/register`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name: name.trim(),
                    email: email.trim(),
                    password
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || data.error || "Registration failed"
                );
            }

            setName("");
            setEmail("");
            setPassword("");

            alert("Vendor registered successfully!");
            showLoginHandler();

        } catch (error) {
            console.error("Registration error:", error);
            setError(error.message || "Unable to register. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="loginSection">
            <form className="authForm" onSubmit={handleSubmit}>
                <h3>Vendor Register</h3>

                {error && <p className="formError">{error}</p>}

                <label htmlFor="registerName">Name</label>
                <input
                    type="text"
                    id="registerName"
                    name="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    required
                />

                <label htmlFor="registerEmail">Email</label>
                <input
                    type="email"
                    id="registerEmail"
                    name="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                />

                <label htmlFor="registerPassword">Password</label>
                <input
                    type="password"
                    id="registerPassword"
                    name="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Create a password (minimum 6 characters)"
                    minLength={6}
                    required
                />

                <div className="btn">
                    <button type="submit" disabled={loading}>
                        {loading ? "Registering..." : "Register"}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default Register;