// src/contexts/AuthContext.jsx
import React, { createContext, useState, useContext, useEffect } from 'react';
import authService from '../services/auth.service';

const AuthContext = createContext({});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    useEffect(() => {
        // Verificar se usuário está logado ao carregar
        const checkAuth = () => {
            const authenticated = authService.isAuthenticated();
            const userData = authService.getCurrentUser();
            
            setIsAuthenticated(authenticated);
            setUser(authenticated ? userData : null);
            setLoading(false);
        };

        checkAuth();
    }, []);

    const login = async (credentials) => {
        const response = await authService.login(credentials);
        
        if (response.sucesso) {
            setIsAuthenticated(true);
            setUser(response.dadosConta);
        }
        
        return response;
    };

    const register = async (userData) => {
        const response = await authService.register(userData);
        return response;
    };

    const logout = () => {
        authService.logout();
        setIsAuthenticated(false);
        setUser(null);
    };

    const value = {
        user,
        loading,
        isAuthenticated,
        login,
        register,
        logout
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};