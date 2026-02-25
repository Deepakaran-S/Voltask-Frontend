import axiosInstance from './axiosInstance';
import type { User, InviteUserPayload } from '../types';

export const getUsers = async (): Promise<User[]> => {
    const { data } = await axiosInstance.get('/users');
    return data;
};

export const inviteUser = async (payload: InviteUserPayload): Promise<{ message: string }> => {
    const { data } = await axiosInstance.post('/users/invite', payload);
    return data;
};

export const deactivateUser = async (id: number): Promise<User> => {
    const { data } = await axiosInstance.patch(`/users/${id}/deactivate`);
    return data;
};

export const deleteAccount = async (): Promise<void> => {
    await axiosInstance.delete('/auth/me');
};
