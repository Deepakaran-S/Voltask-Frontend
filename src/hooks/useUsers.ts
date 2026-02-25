import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getUsers, inviteUser, deactivateUser } from '../api/users';
import type { InviteUserPayload } from '../types';

export const USERS_KEY = ['users'] as const;

export const useUsers = () =>
    useQuery({
        queryKey: USERS_KEY,
        queryFn: getUsers,
        staleTime: 30_000,
    });

export const useInviteUser = () => {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (payload: InviteUserPayload) => inviteUser(payload),
        onSuccess: () => qc.invalidateQueries({ queryKey: USERS_KEY }),
    });
};

export const useDeactivateUser = () => {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (id: number) => deactivateUser(id),
        onSuccess: () => qc.invalidateQueries({ queryKey: USERS_KEY }),
    });
};
