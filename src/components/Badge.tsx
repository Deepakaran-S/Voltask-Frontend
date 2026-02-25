import React from 'react';
import type { TaskStatus, TaskPriority } from '../types';

type BadgeVariant = TaskStatus | TaskPriority | 'admin' | 'manager' | 'employee' | 'active' | 'inactive' | 'member';

const map: Record<BadgeVariant, string> = {
    // Status
    completed: 'bg-[rgba(59,130,246,0.15)] text-[#3b82f6]',
    'in-progress': 'bg-[rgba(59,130,246,0.1)] text-[#60a5fa]',
    pending: 'bg-[rgba(110,118,129,0.15)] text-[#6e7681]',
    overdue: 'bg-[rgba(239,68,68,0.15)] text-[#ef4444]',
    // Priority
    high: 'bg-[rgba(239,68,68,0.15)] text-[#ef4444]',
    medium: 'bg-[rgba(59,130,246,0.15)] text-[#3b82f6]',
    low: 'bg-[rgba(34,197,94,0.15)] text-[#22c55e]',
    // Role
    admin: 'bg-[rgba(239,68,68,0.15)] text-[#ef4444]',
    manager: 'bg-[rgba(59,130,246,0.15)] text-[#3b82f6]',
    employee: 'bg-[rgba(59,130,246,0.15)] text-[#60a5fa]',
    member: 'bg-[rgba(59,130,246,0.15)] text-[#60a5fa]',
    // User status
    active: 'bg-[rgba(59,130,246,0.15)] text-[#60a5fa]',
    inactive: 'bg-[rgba(110,118,129,0.15)] text-[#6e7681]',
};

const labels: Partial<Record<BadgeVariant, string>> = {
    'in-progress': 'In Progress',
    pending: 'Pending',
};

const Badge: React.FC<{ variant: BadgeVariant }> = ({ variant }) => (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium whitespace-nowrap capitalize ${map[variant] ?? map.pending}`}>
        {labels[variant] ?? variant}
    </span>
);

export default Badge;
