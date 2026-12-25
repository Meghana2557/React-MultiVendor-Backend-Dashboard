
import React, { useCallback, useEffect, useState } from "react";
import { api_url } from "../data/apiPath";

const AllProducts = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [deletingId, setDeletingId] = useState(null);

    const productHandler = useCallback(async () => {
        const firmId = localStorage.getItem("firmId");

        if (!firmId) {
            setError("No firm found. Please add your firm first.");
            setLoading(false);
            return;
        }

        try {
            setLoading(true);
            setError("");

            const response = await fetch(
                `${api_url}/product/${firmId}/products`
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to fetch products");
            }

            setProducts(Array.isArray(data.products) ? data.products : []);

        } catch (error) {
            console.error("Fetch products error:", error);
            setError(error.message || "Unable to load products.");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        productHandler();
    }, [productHandler]);

    const deleteProductById = async (productId) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this product?"
        );

        if (!confirmDelete) {
            return;
        }

        const loginToken = localStorage.getItem("loginToken");

        if (!loginToken) {
            setError("Your session has expired. Please log in again.");
            return;
        }

        try {
            setDeletingId(productId);
            setError("");

            const response = await fetch(
                `${api_url}/product/${productId}`,
                {
                    method: "DELETE",
                    headers: {
                        token: loginToken
                    }
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to delete product");
            }

            setProducts((currentProducts) =>
                currentProducts.filter((item) => item._id !== productId)
            );

        } catch (error) {
            console.error("Delete product error:", error);
            setError(error.message || "Unable to delete product.");
        } finally {
            setDeletingId(null);
        }
    };

    if (loading) {
        return <div className="productsMessage">Loading products...</div>;
    }

    if (error) {
        return (
            <div className="productsMessage">
                <p className="formError">{error}</p>
                <button type="button" onClick={productHandler}>
                    Try Again
                </button>
            </div>
        );
    }

    if (products.length === 0) {
        return (
            <div className="productsMessage">
                <h3>No products added yet</h3>
                <p>Add your first product to see it here.</p>
            </div>
        );
    }

    return (
        <div className="allProductsSection">
            <h3>All Products</h3>

            <div className="productTableWrapper">
                <table className="productTable">
                    <thead>
                        <tr>
                            <th>Product Name</th>
                            <th>Price</th>
                            <th>Image</th>
                            <th>Category</th>
                            <th>Delete</th>
                        </tr>
                    </thead>

                    <tbody>
                        {products.map((item) => (
                            <tr key={item._id}>
                                <td>{item.productName}</td>
                                <td>₹{item.price}</td>

                                <td>
                                    {item.image ? (
                                        <img
                                            src={`${api_url}/uploads/${item.image}`}
                                            alt={item.productName}
                                            className="productThumbnail"
                                        />
                                    ) : (
                                        <span>No image</span>
                                    )}
                                </td>

                                <td>
                                    {Array.isArray(item.category)
                                        ? item.category.join(", ")
                                        : item.category}
                                </td>

                                <td>
                                    <button
                                        type="button"
                                        className="deleteButton"
                                        onClick={() => deleteProductById(item._id)}
                                        disabled={deletingId === item._id}
                                    >
                                        {deletingId === item._id
                                            ? "Deleting..."
                                            : "Delete"}
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AllProducts;