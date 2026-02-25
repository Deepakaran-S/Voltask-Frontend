import axiosInstance from './axiosInstance';
import type { Task, CreateTaskPayload, UpdateTaskPayload } from '../types';

export const getTasks = async (search?: string): Promise<Task[]> => {
    const { data } = await axiosInstance.get('/tasks/', { params: search ? { search } : {} });
    return data;
};

export const createTask = async (payload: CreateTaskPayload): Promise<Task> => {
    const { data } = await axiosInstance.post('/tasks/', payload);
    return data;
};

export const updateTask = async (id: number, payload: UpdateTaskPayload): Promise<Task> => {
    const { data } = await axiosInstance.patch(`/tasks/${id}`, payload);
    return data;
};

export const deleteTask = async (id: number): Promise<void> => {
    await axiosInstance.delete(`/tasks/${id}`);
};

export const assignTask = async (id: number, assigned_to: number): Promise<Task> => {
    const { data } = await axiosInstance.patch(`/tasks/${id}/assign`, { assigned_to });
    return data;
};
