import { api } from "./api";

export const registerUser = (data: {
    name: string;
    email: string;
    password: string;
}) => {
    return api("/users/register", {
        method: "POST",
        body: JSON.stringify(data)
    });
};

export const loginUser = (data: {
    email: string;
    password: string;
}) => {
    return api("/users/login", {
        method: "POST",
        body: JSON.stringify(data)
    });
};

export const getProfile = () => {
    return api("/users/profile");
};