import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    const [loggedInUser, setLoggedInUser] = useState(() => {
        return JSON.parse(localStorage.getItem("loggedInUser")) || null;
    });

    const login = (user) => {
        localStorage.setItem("loggedInUser", JSON.stringify(user));
        setLoggedInUser(user);
    };

    const logout = () => {
        localStorage.removeItem("loggedInUser");
        setLoggedInUser(null);
    };

    return (
        <AuthContext.Provider value={{ loggedInUser, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);