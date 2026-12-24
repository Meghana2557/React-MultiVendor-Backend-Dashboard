import React, { useEffect, useState } from 'react'
import { api_url } from '../data/apiPath'

const AllProducts = () => {

    const [product,setProduct] = useState([])

    const productHandler = async()=>{
            const firmId = localStorage.getItem("firmId")
    try {
        const response = await fetch(`${api_url}/product/${firmId}/products`)
        const newProductData = await response.json()
        setProduct(newProductData.products)
        console.log(newProductData.products)

    } catch (error) {
        console.error("failed to fetch products",error)
        alert("failed to fetch products")
    }
        }

useEffect(()=>{
            productHandler()
            console.log(useEffect)
        },[])

       
const deleteProductById = async (productId) => {

    const confirmDelete = window.confirm("Are you sure you want to delete?");

    if (!confirmDelete) {
        return;
    }

    try {
        const response = await fetch(`${api_url}/${productId}`, {
            method: "DELETE"
        });

        if (response.ok) {

            setProduct(product.filter((pro) => pro._id !== productId));

            alert("Product deleted successfully");

        } else {
            alert("Failed to delete product");
        }

    } catch (error) {
        console.error("Failed to delete:", error);
        alert("Failed to delete product");
    }
};

  return (
    <div>
        {
            !product ? (<p>No products added</p>) : (
                <table className="productTable">
                    <thead>
                        <tr>
                            <th>Product Name</th>
                            <th>Price</th>
                            <th>Image</th>
                            <th>Delete</th>
                        </tr>
                    </thead>

                    <tbody>
                        {product.map((item)=>{
                            return  <>
                                <tr key={item._id}>
                                    <td>{item.productName}</td>
                                    <td>{item.price}</td>
                                    <td>
                                        {item.image && (
                                            <img src={`${api_url}/uploads/${item.image}`}  alt={item.productName} style={{ width:'50px',height:'50px' }}/>
                                        )}
                                    </td>
                                    <td>
                                        <button onClick={()=>deleteProductById(item._id)}>Delete</button>
                                    </td>
                                </tr>
                            </>
                        })}
                    </tbody>
                </table>
            )
        }
    </div>
  )
}

export default AllProducts
