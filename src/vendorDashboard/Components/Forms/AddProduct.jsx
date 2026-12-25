
import React, { useRef, useState } from "react";
import { api_url } from "../../data/apiPath";

const AddProduct = () => {
    const [productName, setProductName] = useState("");
    const [price, setPrice] = useState("");
    const [category, setCategory] = useState([]);
    const [bestSeller, setBestSeller] = useState(false);
    const [image, setImage] = useState(null);
    const [description, setDescription] = useState("");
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

    const handleImageUpload = (event) => {
        const selectedImage = event.target.files?.[0] || null;
        setImage(selectedImage);
    };

    const handleAddProduct = async (e) => {
        e.preventDefault();
        setError("");

        const loginToken = localStorage.getItem("loginToken");
        const firmId = localStorage.getItem("firmId");

        if (!loginToken) {
            setError("Please log in before adding a product.");
            return;
        }

        if (!firmId) {
            setError("Please add your firm before adding products.");
            return;
        }

        if (category.length === 0) {
            setError("Please select a product category.");
            return;
        }

        if (Number(price) <= 0 || !Number.isFinite(Number(price))) {
            setError("Please enter a valid product price.");
            return;
        }

        setLoading(true);

        try {
            const formData = new FormData();

            formData.append("productName", productName.trim());
            formData.append("price", price);
            formData.append("description", description.trim());
            formData.append("bestseller", String(bestSeller));

            category.forEach((value) => {
                formData.append("category", value);
            });

            if (image) {
                formData.append("image", image);
            }

            const response = await fetch(
                `${api_url}/product/add/${firmId}`,
                {
                    method: "POST",
                    headers: {
                        token: loginToken
                    },
                    body: formData
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to add product");
            }

            setProductName("");
            setPrice("");
            setCategory([]);
            setBestSeller(false);
            setImage(null);
            setDescription("");

            if (fileInputRef.current) {
                fileInputRef.current.value = "";
            }

            e.target.reset();

            alert("Product added successfully!");

        } catch (error) {
            console.error("Add product error:", error);
            setError(error.message || "Unable to add product. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="productSection">
            <form className="tableform" onSubmit={handleAddProduct}>
                <h3>Add Product</h3>

                {error && <p className="formError">{error}</p>}

                <label htmlFor="productName">Product Name</label>
                <input
                    id="productName"
                    type="text"
                    value={productName}
                    onChange={(e) => setProductName(e.target.value)}
                    placeholder="Enter product name"
                    required
                />

                <label htmlFor="productPrice">Price</label>
                <input
                    id="productPrice"
                    type="number"
                    min="0.01"
                    step="0.01"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="Enter price"
                    required
                />

                <div className="checkInp">
                    <label>Category</label>

                    <div className="inputsContainer">
                        <div className="checkboxContainer">
                            <label htmlFor="productVeg">Veg</label>
                            <input
                                id="productVeg"
                                type="checkbox"
                                value="Veg"
                                checked={category.includes("Veg")}
                                onChange={handleCategoryChange}
                            />
                        </div>

                        <div className="checkboxContainer">
                            <label htmlFor="productNonVeg">Non Veg</label>
                            <input
                                id="productNonVeg"
                                type="checkbox"
                                value="Non Veg"
                                checked={category.includes("Non Veg")}
                                onChange={handleCategoryChange}
                            />
                        </div>
                    </div>
                </div>

                <div className="checkInp">
                    <label>Best Seller</label>

                    <div className="inputsContainer">
                        <div className="checkboxContainer">
                            <label htmlFor="bestSellerYes">Yes</label>
                            <input
                                id="bestSellerYes"
                                type="radio"
                                name="bestSeller"
                                checked={bestSeller === true}
                                onChange={() => setBestSeller(true)}
                            />
                        </div>

                        <div className="checkboxContainer">
                            <label htmlFor="bestSellerNo">No</label>
                            <input
                                id="bestSellerNo"
                                type="radio"
                                name="bestSeller"
                                checked={bestSeller === false}
                                onChange={() => setBestSeller(false)}
                            />
                        </div>
                    </div>
                </div>

                <label htmlFor="productDescription">Description</label>
                <textarea
                    id="productDescription"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Enter product description"
                    rows="3"
                />

                <div className="firmimage">
                    <label htmlFor="productImage">Product Image</label>
                    <input
                        ref={fileInputRef}
                        id="productImage"
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        onChange={handleImageUpload}
                    />
                </div>

                <div className="btn">
                    <button type="submit" disabled={loading}>
                        {loading ? "Adding Product..." : "Add Product"}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default AddProduct;