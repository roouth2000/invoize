import { createContext, useState, useEffect } from "react";

const AuthContext = createContext();

export default AuthContext;

export const AuthProvider = ({ children }) => {
    const [userData, setUserData] = useState({
        token: localStorage.getItem("auth-token"),
        user: JSON.parse(localStorage.getItem("user"))
    });

    useEffect(() => {
        if (userData.token) {
            const token = userData.token;
            const user = userData.user;
            localStorage.setItem("auth-token", token);
            localStorage.setItem("user", JSON.stringify(user));
        }
    }, [userData]);

    return (
        <AuthContext.Provider value={{ userData, setUserData }}>
            {children}
        </AuthContext.Provider>
    );
};