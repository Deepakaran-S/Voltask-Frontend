import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { AuthState } from '../types';
import { getMe } from '../api/auth';

interface AuthContextType extends AuthState {
    login: (token: string) => Promise<void>;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [state, setState] = useState<AuthState>(() => {
        const token = localStorage.getItem('token');
        return {
            user: null,
            token,
            isAuthenticated: !!token,
        };
    });
    const [loading, setLoading] = useState(true);

    const fetchUser = useCallback(async (token: string) => {
        try {
            const user = await getMe();
            setState({ user, token, isAuthenticated: true });
        } catch {
            localStorage.removeItem('token');
            setState({ user: null, token: null, isAuthenticated: false });
        }
    }, []);

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            fetchUser(token).finally(() => setLoading(false));
        } else {
            setLoading(false);
        }
    }, [fetchUser]);

    const login = async (token: string) => {
        localStorage.setItem('token', token);
        await fetchUser(token);
    };

    const logout = () => {
        localStorage.removeItem('token');
        setState({ user: null, token: null, isAuthenticated: false });
    };

    if (loading) {
        return (
            <div className="app-loading">
                <div className="spinner" />
            </div>
        );
    }

    return (
        <AuthContext.Provider value={{ ...state, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = (): AuthContextType => {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be used within AuthProvider');
    return ctx;
};
