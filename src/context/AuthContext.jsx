// src/context/AuthContext.jsx

import { createContext, useState, useContext } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
    // en vez de undefined, ponés un usuario falso
    const [user, setUser] = useState({
        id: 1,
        name: "Usuario Demo",
        email: "demo@gym.com"
    });

    const login = async (email, password) => {
        // temporal: simular login sin backend
        setUser({
            id: 1,
            name: "Usuario Demo",
            email: email
        });
    };

    const logout = () => setUser(null);

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}


