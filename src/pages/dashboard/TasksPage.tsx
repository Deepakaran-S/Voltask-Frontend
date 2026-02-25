import React, { useState } from 'react';
import { Plus, Search, Trash2, Loader2, UserPlus } from 'lucide-react';
import { useTasks, useCreateTask, useDeleteTask, useUpdateTask } from '../../hooks/useTasks';
import { useUsers } from '../../hooks/useUsers';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import Badge from '../../components/Badge';
import Modal from '../../components/Modal';
import { assignTask } from '../../api/tasks';
import { useQueryClient } from '@tanstack/react-query';
import { TASKS_KEY } from '../../hooks/useTasks';
import type { TaskStatus, CreateTaskPayload } from '../../types';

const inputCls = "w-full bg-[#0d1117] border border-[#21262d] rounded-md px-3 py-2 text-[#e6edf3] text-sm placeholder-[#6e7681] outline-none focus:border-[#3b82f6] transition-all";

type ModalMode = 'create' | 'assign' | null;

const TasksPage: React.FC = () => {
    const { user } = useAuth();
    const { showToast } = useToast();
    const qc = useQueryClient();
    const [search, setSearch] = useState('');
    const [modal, setModal] = useState<ModalMode>(null);
    const [selectedTaskId, setSelectedTaskId] = useState<number>(0);
    const [assigneeId, setAssigneeId] = useState<string>('');
    const [assigning, setAssigning] = useState(false);

    const [form, setForm] = useState<CreateTaskPayload>({
        title: '', description: '', assigned_to: null,
    });

    const { data: tasks = [], isLoading } = useTasks(search || undefined);
    const { data: users = [] } = useUsers();
    const createTask = useCreateTask();
    const deleteTask = useDeleteTask();
    const updateTask = useUpdateTask();

    // Build user id → name lookup
    const userMap = new Map(users.map(u => [u.id, u.name]));
    const getAssigneeName = (id: number | null) => (id ? userMap.get(id) ?? 'Unassigned' : 'Unassigned');

    const isAdmin = user?.role === 'admin';
    const isManager = user?.role === 'manager';
    const isEmployee = user?.role === 'employee';
    const canCreate = isAdmin || isManager;
    const canDelete = isAdmin;
    const canAssign = isAdmin || isManager;

    // Employees only see their own tasks
    const visibleTasks = isEmployee
        ? tasks.filter(t => t.assigned_to === user?.id)
        : tasks;

    const openAssign = (taskId: number) => {
        setSelectedTaskId(taskId);
        setAssigneeId('');
        setModal('assign');
    };

    const handleCreate = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await createTask.mutateAsync(form);
            showToast('Task created successfully!', 'success');
            setModal(null);
            setForm({ title: '', description: '', assigned_to: null });
        } catch {
            showToast('Failed to create task.', 'error');
        }
    };

    const handleAssign = async (e: React.FormEvent) => {
        e.preventDefault();
        setAssigning(true);
        try {
            await assignTask(selectedTaskId, Number(assigneeId));
            qc.invalidateQueries({ queryKey: TASKS_KEY });
            showToast('Task assigned successfully!', 'success');
            setModal(null);
        } catch {
            showToast('Failed to assign task.', 'error');
        } finally {
            setAssigning(false);
        }
    };

    const handleStatusChange = (taskId: number, status: TaskStatus) => {
        updateTask.mutate({ id: taskId, payload: { status } }, {
            onSuccess: () => showToast(`Task marked as ${status.replace('-', ' ')}`, 'success'),
            onError: () => showToast('Failed to update task status.', 'error')
        });
    };

    const formatDate = (d: string) => {
        try { return new Date(d).toLocaleDateString('en-US', { month: 'numeric', day: 'numeric', year: 'numeric' }); }
        catch { return d; }
    };

    const statusOptions: TaskStatus[] = ['pending', 'in-progress', 'completed'];

    return (
        <div>
            {/* Header */}
            <div className="flex items-start justify-between mb-7">
                <div>
                    <h1 className="text-[26px] font-bold text-[#e6edf3]">Tasks</h1>
                    <p className="text-sm text-[#8b949e] mt-0.5">Manage and track all your tasks</p>
                </div>
                {canCreate && (
                    <button
                        onClick={() => setModal('create')}
                        className="bg-[#3b82f6] hover:bg-[#2563eb] text-white text-sm font-medium px-4 py-2 rounded-md flex items-center gap-2 cursor-pointer border-none transition-all hover:-translate-y-0.5"
                    >
                        <Plus size={16} /> New Task
                    </button>
                )}
            </div>

            {/* Role hint for employee */}
            {isEmployee && (
                <div className="mb-5 bg-[rgba(59,130,246,0.08)] border border-[rgba(59,130,246,0.2)] rounded-lg px-4 py-2.5 text-xs text-[#60a5fa]">
                    Showing only tasks assigned to you. You can update task status.
                </div>
            )}

            {/* Table container */}
            <div className="bg-[#1a2030] border border-[#21262d] rounded-xl overflow-hidden">
                {/* Toolbar */}
                <div className="flex justify-end px-5 py-4 border-b border-[#21262d]">
                    <div className="relative">
                        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6e7681]" />
                        <input
                            value={search} onChange={e => setSearch(e.target.value)}
                            placeholder="Search tasks..."
                            className="bg-[#0d1117] border border-[#21262d] rounded-md pl-8 pr-4 py-2 text-[#e6edf3] text-sm placeholder-[#6e7681] outline-none focus:border-[#3b82f6] w-52 transition-all focus:w-64"
                        />
                    </div>
                </div>

                {isLoading ? (
                    <div className="p-12 text-center text-sm text-[#6e7681]">Loading…</div>
                ) : visibleTasks.length === 0 ? (
                    <div className="p-14 text-center text-sm text-[#6e7681]">No tasks found.</div>
                ) : (
                    <table className="w-full border-collapse">
                        <thead>
                            <tr className="bg-black/15 text-[11px] uppercase tracking-wider text-[#6e7681] font-semibold border-b border-[#21262d]">
                                <th className="px-5 py-3.5 text-left">Title</th>
                                <th className="px-5 py-3.5 text-left">Assignee</th>
                                <th className="px-5 py-3.5 text-left">Status</th>
                                <th className="px-5 py-3.5 text-left">Created at</th>
                                {!isEmployee && <th className="px-5 py-3.5 text-left">Actions</th>}
                            </tr>
                        </thead>
                        <tbody>
                            {visibleTasks.map(task => (
                                <tr key={task.id} className="border-b border-[#21262d] hover:bg-[#1e2638] transition-colors last:border-0">
                                    <td className="px-5 py-3.5">
                                        <p className="text-sm font-medium text-[#e6edf3]">{task.title}</p>
                                        {task.description && (
                                            <p className="text-xs text-[#6e7681] mt-0.5 truncate max-w-[200px]">{task.description}</p>
                                        )}
                                    </td>
                                    <td className="px-5 py-3.5 text-sm text-[#e6edf3]">{getAssigneeName(task.assigned_to)}</td>

                                    {/* Status — employees can update */}
                                    <td className="px-5 py-3.5">
                                        {isEmployee ? (
                                            <select
                                                value={task.status}
                                                onChange={e => handleStatusChange(task.id, e.target.value as TaskStatus)}
                                                className="bg-[#0d1117] border border-[#21262d] rounded-md px-2 py-1 text-xs text-[#e6edf3] outline-none focus:border-[#3b82f6] cursor-pointer"
                                            >
                                                {statusOptions.map(s => (
                                                    <option key={s} value={s}>{s.replace('_', ' ')}</option>
                                                ))}
                                            </select>
                                        ) : (
                                            <Badge variant={task.status as TaskStatus} />
                                        )}
                                    </td>

                                    <td className="px-5 py-3.5 text-sm text-[#8b949e]">{formatDate(task.created_at)}</td>

                                    {/* Actions — hidden for employees */}
                                    {!isEmployee && (
                                        <td className="px-5 py-3.5">
                                            <div className="flex items-center gap-1">
                                                {/* Assign — admin & manager */}
                                                {canAssign && (
                                                    <button
                                                        onClick={() => openAssign(task.id)}
                                                        title="Assign task"
                                                        className="w-8 h-8 flex items-center justify-center rounded-md text-[#6e7681] hover:bg-[rgba(59,130,246,0.15)] hover:text-[#3b82f6] transition-all cursor-pointer border-none bg-transparent"
                                                    >
                                                        <UserPlus size={15} />
                                                    </button>
                                                )}
                                                {/* Delete — admin only */}
                                                {canDelete && (
                                                    <button
                                                        onClick={() => deleteTask.mutate(task.id, {
                                                            onSuccess: () => showToast('Task deleted successfully', 'success'),
                                                            onError: () => showToast('Failed to delete task', 'error')
                                                        })}
                                                        disabled={deleteTask.isPending}
                                                        title="Delete task"
                                                        className="w-8 h-8 flex items-center justify-center rounded-md text-[#6e7681] hover:bg-[rgba(239,68,68,0.15)] hover:text-[#ef4444] transition-all cursor-pointer border-none bg-transparent"
                                                    >
                                                        {deleteTask.isPending ? <Loader2 size={15} className="animate-spin" /> : <Trash2 size={15} />}
                                                    </button>
                                                )}
                                            </div>
                                        </td>
                                    )}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>

            {/* ── Create Task Modal ── */}
            {modal === 'create' && (
                <Modal title="New Task" onClose={() => setModal(null)}
                    footer={
                        <>
                            <button onClick={() => setModal(null)} className="px-4 py-2 rounded-md text-sm text-[#8b949e] hover:bg-[#1e2638] cursor-pointer bg-transparent border-none">Cancel</button>
                            <button form="create-task-form" type="submit" disabled={createTask.isPending}
                                className="px-4 py-2 rounded-md text-sm bg-[#3b82f6] text-white hover:bg-[#2563eb] cursor-pointer border-none flex items-center gap-1.5 disabled:opacity-50">
                                {createTask.isPending && <Loader2 size={13} className="animate-spin" />} Create Task
                            </button>
                        </>
                    }
                >
                    <form id="create-task-form" onSubmit={handleCreate} className="space-y-3.5">
                        <div>
                            <label className="block text-xs text-[#8b949e] mb-1.5 font-medium">Title *</label>
                            <input className={inputCls} required placeholder="Task title"
                                value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} />
                        </div>
                        <div>
                            <label className="block text-xs text-[#8b949e] mb-1.5 font-medium">Description</label>
                            <textarea className={`${inputCls} resize-none`} rows={2} placeholder="Task description"
                                value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} />
                        </div>
                        <div>
                            <label className="block text-xs text-[#8b949e] mb-1.5 font-medium">Assign To *</label>
                            <select className={inputCls} required
                                value={form.assigned_to ?? ''}
                                onChange={e => setForm(f => ({ ...f, assigned_to: Number(e.target.value) }))}>
                                <option value="">Select a member…</option>
                                {users.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
                            </select>
                        </div>
                    </form>
                </Modal>
            )}

            {/* ── Assign Task Modal ── */}
            {modal === 'assign' && (
                <Modal title="Assign Task" onClose={() => setModal(null)}
                    footer={
                        <>
                            <button onClick={() => setModal(null)} className="px-4 py-2 rounded-md text-sm text-[#8b949e] hover:bg-[#1e2638] cursor-pointer bg-transparent border-none">Cancel</button>
                            <button form="assign-form" type="submit" disabled={assigning || !assigneeId}
                                className="px-4 py-2 rounded-md text-sm bg-[#3b82f6] text-white hover:bg-[#2563eb] cursor-pointer border-none flex items-center gap-1.5 disabled:opacity-50">
                                {assigning && <Loader2 size={13} className="animate-spin" />} Assign
                            </button>
                        </>
                    }
                >
                    <form id="assign-form" onSubmit={handleAssign} className="space-y-3.5">
                        <div>
                            <label className="block text-xs text-[#8b949e] mb-1.5 font-medium">Assign to *</label>
                            <select className={inputCls} required value={assigneeId} onChange={e => setAssigneeId(e.target.value)}>
                                <option value="">Select a member…</option>
                                {users.map(u => <option key={u.id} value={u.id}>{u.name} ({u.role})</option>)}
                            </select>
                        </div>
                    </form>
                </Modal>
            )}
        </div>
    );
};

export default TasksPage;
