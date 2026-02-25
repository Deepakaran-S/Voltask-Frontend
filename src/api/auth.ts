import axiosInstance from './axiosInstance';
import type { LoginPayload, RegisterPayload, User } from '../types';

export const login = async (payload: LoginPayload): Promise<{ message: string }> => {
    const { data } = await axiosInstance.post('/auth/login', payload);
    return data;
};

export const verifyLogin = async (email: string, otp: string): Promise<{ access_token: string }> => {
    const { data } = await axiosInstance.post('/auth/verify-login', { email, otp });
    return data;
};

export const register = async (payload: RegisterPayload): Promise<{ message: string }> => {
    const { data } = await axiosInstance.post('/auth/register', payload);
    return data;
};

export const getMe = async (): Promise<User> => {
    const { data } = await axiosInstance.get('/auth/me');
    return data;
};

export const forgotPassword = async (email: string): Promise<{ message: string }> => {
    const { data } = await axiosInstance.post('/auth/forgot-password', { email });
    return data;
};

export const verifyResetOtp = async (email: string, otp: string): Promise<{ reset_token: string }> => {
    const { data } = await axiosInstance.post('/auth/verify-reset-otp', { email, otp });
    return data;
};

export const resetPassword = async (reset_token: string, new_password: string): Promise<{ message: string }> => {
    const { data } = await axiosInstance.post('/auth/reset-password', { reset_token, new_password });
    return data;
};

export const verifyEmail = async (email: string, otp: string): Promise<{ access_token?: string; message: string }> => {
    const { data } = await axiosInstance.post('/auth/verify-email', { email, otp });
    return data;
};

export const changePassword = async (old_password: string, new_password: string): Promise<{ message: string }> => {
    const { data } = await axiosInstance.put('/auth/change-password', { old_password, new_password });
    return data;
};
