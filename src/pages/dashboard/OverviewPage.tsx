import React from 'react';
import { CheckCircle2, Clock, Users } from 'lucide-react';
import { useTasks } from '../../hooks/useTasks';
import { useUsers } from '../../hooks/useUsers';
import { useAuth } from '../../context/AuthContext';
import Badge from '../../components/Badge';
import type { Task, TaskStatus } from '../../types';

interface StatCardProps {
    label: string;
    value: number;
    icon: React.ReactNode;
    iconBg: string;
}

const StatCard: React.FC<StatCardProps> = ({ label, value, icon, iconBg }) => (
    <div className="bg-[#1a2030] border border-[#21262d] rounded-xl p-5 flex items-center justify-between hover:border-[#30363d] transition-all hover:-translate-y-0.5">
        <div>
            <p className="text-xs text-[#8b949e] mb-2">{label}</p>
            <p className="text-4xl font-bold text-[#e6edf3]">{value}</p>
        </div>
        <div className={`w-11 h-11 rounded-lg flex items-center justify-center ${iconBg}`}>
            {icon}
        </div>
    </div>
);

const OverviewPage: React.FC = () => {
    const { user } = useAuth();
    const { data: tasks = [], isLoading: tasksLoading } = useTasks();
    const { data: users = [], isLoading: usersLoading } = useUsers();

    const isEmployee = user?.role === 'employee';

    // Build user id → name lookup
    const userMap = new Map(users.map(u => [u.id, u.name]));
    const getAssigneeName = (id: number | null) => (id ? userMap.get(id) ?? 'Unassigned' : 'Unassigned');

    // Filter tasks for employees: only their own
    const visibleTasks = isEmployee
        ? tasks.filter(t => t.assigned_to === user?.id)
        : tasks;

    const total = visibleTasks.length;
    const inProgress = visibleTasks.filter(t => t.status === 'in-progress').length;
    const completed = visibleTasks.filter(t => t.status === 'completed').length;

    const teamMembers = users.length;

    const recentTasks = [...visibleTasks]
        .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
        .slice(0, 5);

    const isLoading = tasksLoading || usersLoading;

    return (
        <div>
            <div className="mb-7">
                <h1 className="text-[26px] font-bold text-[#e6edf3]">Dashboard</h1>
                <p className="text-sm text-[#8b949e] mt-0.5">
                    {isEmployee ? "Here's an overview of your assigned tasks." : "Welcome back! Here's an overview of your workspace."}
                </p>
            </div>

            {/* Stat cards */}
            <div className="grid grid-cols-4 gap-4 mb-7">
                <StatCard label={isEmployee ? "My Tasks" : "Total Tasks"} value={total}
                    icon={<CheckCircle2 size={20} className="text-[#3b82f6]" />}
                    iconBg="bg-[rgba(59,130,246,0.15)]" />
                <StatCard label="In Progress" value={inProgress}
                    icon={<Clock size={20} className="text-[#3b82f6]" />}
                    iconBg="bg-[rgba(59,130,246,0.1)]" />
                <StatCard label="Completed" value={completed}
                    icon={<CheckCircle2 size={20} className="text-[#22c55e]" />}
                    iconBg="bg-[rgba(34,197,94,0.15)]" />
                {!isEmployee && (
                    <StatCard label="Team Members" value={teamMembers}
                        icon={<Users size={20} className="text-[#3b82f6]" />}
                        iconBg="bg-[rgba(59,130,246,0.15)]" />
                )}
            </div>

            {/* Recent Tasks */}
            <div className="bg-[#1a2030] border border-[#21262d] rounded-xl p-5">
                <h2 className="text-sm font-semibold text-[#e6edf3] mb-4">
                    {isEmployee ? "My Recent Tasks" : "Recent Tasks"}
                </h2>
                {isLoading ? (
                    <div className="py-8 text-center text-sm text-[#6e7681]">Loading…</div>
                ) : recentTasks.length === 0 ? (
                    <div className="py-12 text-center text-sm text-[#6e7681]">No tasks yet.</div>
                ) : (
                    <div className="flex flex-col gap-3">
                        {recentTasks.map((task: Task) => (
                            <div key={task.id} className="bg-[#0d1117] border border-[#21262d] rounded-lg px-5 py-4 flex items-center justify-between hover:border-[#30363d] transition-all">
                                <div>
                                    <p className="text-sm font-semibold text-[#e6edf3]">{task.title}</p>
                                    <p className="text-xs text-[#6e7681] mt-1">
                                        Assigned to {getAssigneeName(task.assigned_to)}
                                    </p>
                                </div>
                                <Badge variant={task.status as TaskStatus} />
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default OverviewPage;
