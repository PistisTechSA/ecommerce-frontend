import { api } from "./api";
import { Product } from "../types/product";

export async function getProducts() {
    return api("/products")
}

export const getProduct = async (id: number): Promise<Product> => {
    const data = await api(`/products/${id}`);
    return data;
};