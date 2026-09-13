import React, { createContext, useState, useEffect } from 'react';
import api from '../services/api';

export const AuthContext = createContext(null);

const parseJwt = (token) => {
    try {
        return JSON.parse(atob(token.split('.')[1]));
    } catch (e) {
        return null;
    }
};

export const AuthProvider = ({ children }) => {
    const [token, setToken] = useState(() => localStorage.getItem('token'));
    const [isAuthenticated, setIsAuthenticated] = useState(() => !!localStorage.getItem('token'));
    const [user, setUser] = useState(null);
    const [isInitializing, setIsInitializing] = useState(true);

    const loadUser = async (authToken) => {
        if (!authToken) {
            setIsInitializing(false);
            return;
        }
        try {
            const decoded = parseJwt(authToken);
            if (decoded && decoded.sub) {
                // In Spring Security JWT, subject is often the username/email
                const response = await api.get(`/users/email/${decoded.sub}`, {
                    headers: { Authorization: `Bearer ${authToken}` }
                });
                setUser(response.data);
            }
        } catch (error) {
            console.error("Failed to load user:", error);
            logout();
        } finally {
            setIsInitializing(false);
        }
    };

    useEffect(() => {
        loadUser(token);
    }, []);

    const login = async (newToken) => {
        localStorage.setItem('token', newToken);
        setToken(newToken);
        setIsAuthenticated(true);
        await loadUser(newToken);
    };

    const logout = () => {
        localStorage.removeItem('token');
        setToken(null);
        setIsAuthenticated(false);
        setUser(null);
    };

    const updateUserInContext = (updatedUser) => {
        setUser(updatedUser);
    };

    if (isInitializing) {
        return <div className="min-h-screen flex items-center justify-center bg-slate-50"><div className="w-8 h-8 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div></div>;
    }

    return (
        <AuthContext.Provider value={{ isAuthenticated, token, user, login, logout, updateUserInContext }}>
            {children}
        </AuthContext.Provider>
    );
};
