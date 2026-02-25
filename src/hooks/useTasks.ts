import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getTasks, createTask, updateTask, deleteTask } from '../api/tasks';
import type { CreateTaskPayload, UpdateTaskPayload } from '../types';

export const TASKS_KEY = ['tasks'] as const;

export const useTasks = (search?: string) =>
    useQuery({
        queryKey: [...TASKS_KEY, search],
        queryFn: () => getTasks(search),
        staleTime: 30_000,
    });

export const useCreateTask = () => {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (payload: CreateTaskPayload) => createTask(payload),
        onSuccess: () => qc.invalidateQueries({ queryKey: TASKS_KEY }),
    });
};

export const useUpdateTask = () => {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: ({ id, payload }: { id: number; payload: UpdateTaskPayload }) =>
            updateTask(id, payload),
        onSuccess: () => qc.invalidateQueries({ queryKey: TASKS_KEY }),
    });
};

export const useDeleteTask = () => {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (id: number) => deleteTask(id),
        onSuccess: () => qc.invalidateQueries({ queryKey: TASKS_KEY }),
    });
};
