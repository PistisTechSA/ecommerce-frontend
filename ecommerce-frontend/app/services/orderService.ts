import { api } from "./api";
import { CartItem } from "../types/order";

export const checkout = (items: CartItem[]) => {
    return api("/orders/checkout", {
        method: "POST",
        body: JSON.stringify({ items })
    });
};

export const getMyOrders = () => {
    return api("/orders/my-orders");
};