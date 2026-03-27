import { api } from "./api";
import { CartItem } from "../types/order";

export const startPayfastPayment = async (items: CartItem[]) => {
    return api("/orders/checkout", {
        method: "POST",
        body: JSON.stringify({ items })
    });
};