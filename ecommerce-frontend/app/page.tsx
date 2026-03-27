"use client"

import { useEffect, useState } from "react"
import { Product } from "./types/product"
import { getProducts } from "./services/productService"
import ProductCard from "./components/productCard"

export default function ShopPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [cart, setCart] = useState<Product[]>([])

  useEffect(() => {
    const loadProducts = async () => {
      const data = await getProducts();
      setProducts(data.products);
    }

    loadProducts()
  }, [])

  const addToCart = (product: Product) => {
    setCart(prev => [...prev, product])
  }

  return (
    <main className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Shop</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map(product => (
          <ProductCard 
          key={product.id} 
          product={product} 
          addToCart={addToCart} 
          />
        ))}
      </div>
    </main>
  )
}