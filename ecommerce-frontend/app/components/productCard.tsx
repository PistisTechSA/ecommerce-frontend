"use client";

import { Product } from "../types/product";

interface Props {
    product: Product
    addToCart: (product: Product) => void
}

export default function ProductCard({ product, addToCart }: Props) {
    return (
        <div className="border rounded-lg p-4 shadow-sm hover:shadow-md transition">
            <img
            src={product.imageUrl || "/Pistis logo.png"} 
            alt={product.name} 
            className="w-full h-48 object-cover rounded" />
            <h3 className="mt-3 text-lg font-semibold">{product.name}</h3>
            <p className="text-gray-600 mt-1">R{product.price.toFixed(2)}</p>
            <button 
                onClick={() => addToCart(product)}
                className="mt-3 w-full bg-black text-white py-2 rounded hover:bg-gray-800 transition"
            >
                Add to Cart
            </button>
        </div>
    
    );
}