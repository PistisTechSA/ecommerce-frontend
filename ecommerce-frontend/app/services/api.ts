const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export async function api(endpoint:string, options: RequestInit = {}) {
    const token = localStorage.getItem("token");

    const res = await fetch(`${API_URL}/products`, {
        headers: {
            "Content-Type": "application/json",
            Authorization: token ? `Bearer ${token}` : "",
            ...options.headers
        },
        ...options
    });

    if (!res.ok) {
        throw new Error("API request failed");
    }
    return res.json();
}
    
