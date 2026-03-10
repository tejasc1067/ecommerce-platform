'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { auth } from '../utils/auth';

interface AuthUser {
    email: string;
    firstName: string;
    lastName: string;
    role: string;
}

interface AuthContextType {
    user: AuthUser | null;
    isAuthenticated: boolean;
    isAdmin: boolean;
    loading: boolean;
    login: (userData: AuthUser, token: string) => void;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType>({
    user: null,
    isAuthenticated: false,
    isAdmin: false,
    loading: true,
    login: () => { },
    logout: () => { },
});

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<AuthUser | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const savedUser = auth.getUser();
        if (savedUser && auth.isAuthenticated()) {
            setUser(savedUser);
        }
        setLoading(false);
    }, []);

    const login = (userData: AuthUser, token: string) => {
        auth.saveTokens({
            accessToken: token,
            tokenType: 'Bearer',
            ...userData,
        });
        setUser(userData);
    };

    const logout = () => {
        auth.logout();
        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                isAuthenticated: !!user,
                isAdmin: user?.role === 'ROLE_ADMIN',
                loading,
                login,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);
