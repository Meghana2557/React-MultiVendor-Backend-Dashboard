// // export const api_url = "http://localhost:5500"

// export const api_url = "https://restaurant-backend-luwd.onrender.com/"


const configuredApiUrl = import.meta.env.VITE_API_URL;

export const api_url = (
    configuredApiUrl || "https://restaurant-backend-luwd.onrender.com"
).replace(/\/+$/, "");