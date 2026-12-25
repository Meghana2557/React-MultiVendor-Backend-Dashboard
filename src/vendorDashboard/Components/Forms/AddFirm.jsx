
import React, { useRef, useState } from "react";
import { api_url } from "../../data/apiPath";

const AddFirm = ({ onFirmAdded }) => {
    const [firmName, setFirmName] = useState("");
    const [area, setArea] = useState("");
    const [category, setCategory] = useState([]);
    const [region, setRegion] = useState([]);
    const [offer, setOffer] = useState("");
    const [file, setFile] = useState(null);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const fileInputRef = useRef(null);

    const handleCategoryChange = (e) => {
        const value = e.target.value;

        setCategory((current) =>
            current.includes(value)
                ? current.filter((item) => item !== value)
                : [...current, value]
        );
    };

    const handleRegionChange = (e) => {
        const value = e.target.value;

        setRegion((current) =>
            current.includes(value)
                ? current.filter((item) => item !== value)
                : [...current, value]
        );
    };

    const handleImageUpload = (event) => {
        const selectedImage = event.target.files?.[0] || null;
        setFile(selectedImage);
    };

    const handleFirmSubmit = async (e) => {
        e.preventDefault();
        setError("");

        const loginToken = localStorage.getItem("loginToken");

        if (!loginToken) {
            setError("Please log in before adding a firm.");
            return;
        }

        if (category.length === 0 || region.length === 0) {
            setError("Please select at least one category and one region.");
            return;
        }

        setLoading(true);

        try {
            const formData = new FormData();

            formData.append("firmName", firmName.trim());
            formData.append("area", area.trim());
            formData.append("offer", offer.trim());

            if (file) {
                formData.append("image", file);
            }

            category.forEach((value) => {
                formData.append("category", value);
            });

            region.forEach((value) => {
                formData.append("region", value);
            });

            const response = await fetch(`${api_url}/firm/add-firm`, {
                method: "POST",
                headers: {
                    token: loginToken
                },
                body: formData
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to add firm");
            }

            localStorage.setItem("firmId", data.firmId);
            localStorage.setItem("firmName", data.firm.firmName);

            setFirmName("");
            setArea("");
            setCategory([]);
            setRegion([]);
            setOffer("");
            setFile(null);

            if (fileInputRef.current) {
                fileInputRef.current.value = "";
            }

            if (onFirmAdded) {
                onFirmAdded(data.firm);
            }

            alert("Firm added successfully!");

        } catch (error) {
            console.error("Add firm error:", error);
            setError(error.message || "An error occurred while adding the firm.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="firmSection">
            <form className="tableform" onSubmit={handleFirmSubmit}>
                <h3>Add Firm</h3>

                {error && <p className="formError">{error}</p>}

                <label htmlFor="firmName">Firm Name</label>
                <input
                    type="text"
                    id="firmName"
                    name="firmName"
                    value={firmName}
                    onChange={(e) => setFirmName(e.target.value)}
                    placeholder="Enter firm name"
                    required
                />

                <label htmlFor="firmArea">Firm Area</label>
                <input
                    type="text"
                    id="firmArea"
                    name="area"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    placeholder="Enter area"
                    required
                />

                <div className="checkInp">
                    <label>Category</label>

                    <div className="inputsContainer">
                        <div className="checkboxContainer">
                            <label htmlFor="firmVeg">Veg</label>
                            <input
                                id="firmVeg"
                                type="checkbox"
                                value="Veg"
                                checked={category.includes("Veg")}
                                onChange={handleCategoryChange}
                            />
                        </div>

                        <div className="checkboxContainer">
                            <label htmlFor="firmNonVeg">Non Veg</label>
                            <input
                                id="firmNonVeg"
                                type="checkbox"
                                value="Non Veg"
                                checked={category.includes("Non Veg")}
                                onChange={handleCategoryChange}
                            />
                        </div>
                    </div>
                </div>

                <div className="checkInp">
                    <label>Region</label>

                    <div className="inputsContainer">
                        <div className="checkboxContainer">
                            <label htmlFor="southIndian">South Indian</label>
                            <input
                                id="southIndian"
                                type="checkbox"
                                value="south-indian"
                                checked={region.includes("south-indian")}
                                onChange={handleRegionChange}
                            />
                        </div>

                        <div className="checkboxContainer">
                            <label htmlFor="northIndian">North Indian</label>
                            <input
                                id="northIndian"
                                type="checkbox"
                                value="north-indian"
                                checked={region.includes("north-indian")}
                                onChange={handleRegionChange}
                            />
                        </div>

                        <div className="checkboxContainer">
                            <label htmlFor="chinese">Chinese</label>
                            <input
                                id="chinese"
                                type="checkbox"
                                value="chinese"
                                checked={region.includes("chinese")}
                                onChange={handleRegionChange}
                            />
                        </div>

                        <div className="checkboxContainer">
                            <label htmlFor="bakery">Bakery</label>
                            <input
                                id="bakery"
                                type="checkbox"
                                value="bakery"
                                checked={region.includes("bakery")}
                                onChange={handleRegionChange}
                            />
                        </div>
                    </div>
                </div>

                <label htmlFor="firmOffer">Offer</label>
                <input
                    type="text"
                    id="firmOffer"
                    name="offer"
                    value={offer}
                    onChange={(e) => setOffer(e.target.value)}
                    placeholder="Enter offer (optional)"
                />

                <div className="firmimage">
                    <label htmlFor="firmImage">Firm Image</label>
                    <input
                        ref={fileInputRef}
                        id="firmImage"
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        onChange={handleImageUpload}
                    />
                </div>

                <div className="btn">
                    <button type="submit" disabled={loading}>
                        {loading ? "Adding Firm..." : "Add Firm"}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default AddFirm;