import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    // Always logged in as Admin
    const [user, setUser] = useState({
        id: 1,
        username: 'admin',
        role: 'admin',
        name: 'Admin User'
    });
    const [loading, setLoading] = useState(false);

    const login = async (username, password) => {
        // Mock login success
        return { success: true };
    };

    const logout = () => {
        // Reset to "admin" even on logout, or do nothing?
        // User requested "remove login", so effectively we can't really logout.
        // Let's just do nothing or maybe reset to same user.
        console.log("Logout disabled as auth is removed");
        alert("Authentication is disabled in this mode.");
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
