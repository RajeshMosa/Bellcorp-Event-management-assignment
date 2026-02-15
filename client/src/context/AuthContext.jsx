import React, { createContext, useState, useEffect, useContext } from 'react';
import API from '../api/axiosConfig';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const loadUser = async () => {
            const userInfo = localStorage.getItem('userInfo');
            if (userInfo) {
                const parsedUser = JSON.parse(userInfo);
                setUser(parsedUser);
                // Optionally, verify token on backend or check expiration here
            }
            setLoading(false);
        };
        loadUser();
    }, []);

    // Login user
    const login = async (email, password) => {
        try {
            const { data } = await API.post('/auth/login', { email, password });
            localStorage.setItem('userInfo', JSON.stringify(data));
            setUser(data);
            navigate('/events');
        } catch (error) {
            console.error('Login failed:', error.response?.data?.message || error.message);
            throw error.response?.data?.message || 'Login failed';
        }
    };

    // Register user
    const register = async (name, email, password) => {
        try {
            const { data } = await API.post('/auth/register', { name, email, password });
            localStorage.setItem('userInfo', JSON.stringify(data));
            setUser(data);
            navigate('/events');
        } catch (error) {
            console.error('Registration failed:', error.response?.data?.message || error.message);
            throw error.response?.data?.message || 'Registration failed';
        }
    };

    // Logout user
    const logout = () => {
        localStorage.removeItem('userInfo');
        setUser(null);
        navigate('/login');
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
