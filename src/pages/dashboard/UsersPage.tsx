import React, { useState } from 'react';
import { Plus, Search, Pencil, Loader2, UserCog } from 'lucide-react';
import { Navigate } from 'react-router-dom';
import { useUsers, useInviteUser, useDeactivateUser } from '../../hooks/useUsers';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import Badge from '../../components/Badge';
import Avatar from '../../components/Avatar';
import Modal from '../../components/Modal';
import type { Role, InviteUserPayload, User } from '../../types';
import axiosInstance from '../../api/axiosInstance';
import { useQueryClient } from '@tanstack/react-query';

const inputCls = "w-full bg-[#0d1117] border border-[#21262d] rounded-md px-3 py-2 text-[#e6edf3] text-sm placeholder-[#6e7681] outline-none focus:border-[#3b82f6] transition-all";

type ModalMode = 'invite' | 'editRole' | null;

const UsersPage: React.FC = () => {
    const { user } = useAuth();
    const { showToast } = useToast();
    const qc = useQueryClient();
    const [search, setSearch] = useState('');
    const [modal, setModal] = useState<ModalMode>(null);
    const [inviteForm, setInviteForm] = useState<InviteUserPayload>({ name: '', email: '', role: 'employee' });

    // Edit role state
    const [editUser, setEditUser] = useState<User | null>(null);
    const [editRole, setEditRole] = useState<Role>('employee');
    const [saving, setSaving] = useState(false);

    if (user?.role !== 'admin') return <Navigate to="/dashboard" replace />;

    const { data: users = [], isLoading } = useUsers();
    const invite = useInviteUser();
    const deactivate = useDeactivateUser();

    const filtered = search
        ? users.filter(u => u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase()))
        : users;

    const totalUsers = users.length;
    const activeUsers = users.filter(u => u.is_active).length;
    const adminCount = users.filter(u => u.role === 'admin').length;

    const handleInvite = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await invite.mutateAsync(inviteForm);
            showToast(`Invitation sent to ${inviteForm.email}!`, 'success');
            setModal(null);
            setInviteForm({ name: '', email: '', role: 'employee' });
        } catch {
            showToast('Failed to send invitation.', 'error');
        }
    };

    const openEditRole = (u: User) => {
        setEditUser(u);
        setEditRole(u.role);
        setModal('editRole');
    };

    const handleEditRole = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!editUser) return;
        setSaving(true);
        try {
            await axiosInstance.patch(`/users/${editUser.id}/role`, { role: editRole });
            qc.invalidateQueries({ queryKey: ['users'] });
            showToast('User role updated!', 'success');
            setModal(null);
            setEditUser(null);
        } catch {
            showToast('Failed to update user role.', 'error');
        } finally {
            setSaving(false);
        }
    };

    const formatDate = (d: string) => {
        try { return new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }); }
        catch { return d; }
    };

    return (
        <div>
            {/* Header */}
            <div className="flex items-start justify-between mb-7">
                <div>
                    <h1 className="text-[26px] font-bold text-[#e6edf3]">Users</h1>
                    <p className="text-sm text-[#8b949e] mt-0.5">Manage team members and permissions</p>
                </div>
                <button onClick={() => setModal('invite')}
                    className="bg-[#3b82f6] hover:bg-[#2563eb] text-white text-sm font-medium px-4 py-2 rounded-md flex items-center gap-2 cursor-pointer border-none transition-all hover:-translate-y-0.5">
                    <Plus size={16} /> Add User
                </button>
            </div>

            {/* Table */}
            <div className="bg-[#1a2030] border border-[#21262d] rounded-xl overflow-hidden mb-5">
                <div className="flex justify-end px-5 py-4 border-b border-[#21262d]">
                    <div className="relative">
                        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6e7681]" />
                        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search users..."
                            className="bg-[#0d1117] border border-[#21262d] rounded-md pl-8 pr-4 py-2 text-[#e6edf3] text-sm placeholder-[#6e7681] outline-none focus:border-[#3b82f6] w-48 transition-all" />
                    </div>
                </div>

                {isLoading ? (
                    <div className="p-12 text-center text-sm text-[#6e7681]">Loading…</div>
                ) : filtered.length === 0 ? (
                    <div className="p-12 text-center text-sm text-[#6e7681]">No users found.</div>
                ) : (
                    <table className="w-full border-collapse">
                        <thead>
                            <tr className="bg-black/15 text-[11px] uppercase tracking-wider text-[#6e7681] font-semibold border-b border-[#21262d]">
                                {['User', 'Role', 'Status', 'Joined', 'Actions'].map(h => (
                                    <th key={h} className="px-5 py-3.5 text-left">{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map(u => (
                                <tr key={u.id} className="border-b border-[#21262d] hover:bg-[#1e2638] transition-colors last:border-0">
                                    <td className="px-5 py-3.5">
                                        <div className="flex items-center gap-3">
                                            <Avatar name={u.name} size="sm" />
                                            <div>
                                                <p className="text-sm font-medium text-[#e6edf3]">{u.name}</p>
                                                <p className="text-xs text-[#6e7681]">{u.email}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-5 py-3.5"><Badge variant={u.role as Role} /></td>
                                    <td className="px-5 py-3.5">
                                        <Badge variant={u.is_active ? 'active' : 'inactive'} />
                                    </td>
                                    <td className="px-5 py-3.5 text-sm text-[#8b949e]">
                                        {formatDate(u.created_at)}
                                    </td>
                                    <td className="px-5 py-3.5">
                                        <div className="flex items-center gap-1">
                                            {/* Change Role */}
                                            <button
                                                onClick={() => openEditRole(u)}
                                                title="Change role"
                                                className="w-8 h-8 flex items-center justify-center rounded-md text-[#6e7681] hover:bg-[rgba(59,130,246,0.15)] hover:text-[#3b82f6] transition-all cursor-pointer border-none bg-transparent"
                                            >
                                                <UserCog size={15} />
                                            </button>
                                            {/* Deactivate */}
                                            {u.is_active && u.id !== user?.id && (
                                                <button
                                                    onClick={() => deactivate.mutate(u.id, {
                                                        onSuccess: () => showToast('User deactivated', 'success'),
                                                        onError: () => showToast('Failed to deactivate user', 'error')
                                                    })}
                                                    disabled={deactivate.isPending}
                                                    title="Deactivate user"
                                                    className="w-8 h-8 flex items-center justify-center rounded-md text-[#6e7681] hover:bg-[rgba(239,68,68,0.15)] hover:text-[#ef4444] transition-all cursor-pointer border-none bg-transparent"
                                                >
                                                    <Pencil size={15} />
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>

            {/* Stat cards */}
            <div className="grid grid-cols-3 gap-4">
                {[
                    { label: 'Total Users', value: totalUsers },
                    { label: 'Active Users', value: activeUsers },
                    { label: 'Admins', value: adminCount },
                ].map(({ label, value }) => (
                    <div key={label} className="bg-[#1a2030] border border-[#21262d] rounded-xl p-5">
                        <p className="text-xs text-[#8b949e] mb-2">{label}</p>
                        <p className="text-4xl font-bold text-[#e6edf3]">{value}</p>
                    </div>
                ))}
            </div>

            {/* ── Invite Modal ── */}
            {modal === 'invite' && (
                <Modal title="Add User" onClose={() => setModal(null)}
                    footer={
                        <>
                            <button onClick={() => setModal(null)} className="px-4 py-2 rounded-md text-sm text-[#8b949e] hover:bg-[#1e2638] cursor-pointer bg-transparent border-none">Cancel</button>
                            <button form="invite-form" type="submit" disabled={invite.isPending}
                                className="px-4 py-2 rounded-md text-sm bg-[#3b82f6] text-white hover:bg-[#2563eb] cursor-pointer border-none flex items-center gap-1.5 disabled:opacity-50">
                                {invite.isPending && <Loader2 size={13} className="animate-spin" />} Send Invite
                            </button>
                        </>
                    }
                >
                    <form id="invite-form" onSubmit={handleInvite} className="space-y-3.5">
                        <div>
                            <label className="block text-xs text-[#8b949e] mb-1.5 font-medium">Full Name *</label>
                            <input className={inputCls} required placeholder="Jane Doe"
                                value={inviteForm.name} onChange={e => setInviteForm(f => ({ ...f, name: e.target.value }))} />
                        </div>
                        <div>
                            <label className="block text-xs text-[#8b949e] mb-1.5 font-medium">Email *</label>
                            <input type="email" className={inputCls} required placeholder="jane@company.com"
                                value={inviteForm.email} onChange={e => setInviteForm(f => ({ ...f, email: e.target.value }))} />
                        </div>
                        <div>
                            <label className="block text-xs text-[#8b949e] mb-1.5 font-medium">Role</label>
                            <select className={inputCls} value={inviteForm.role} onChange={e => setInviteForm(f => ({ ...f, role: e.target.value as Role }))}>
                                <option value="employee">Employee</option>
                                <option value="manager">Manager</option>
                                <option value="admin">Admin</option>
                            </select>
                        </div>
                    </form>
                </Modal>
            )}

            {/* ── Edit Role Modal ── */}
            {modal === 'editRole' && editUser && (
                <Modal title="Change Role" onClose={() => { setModal(null); setEditUser(null); }}
                    footer={
                        <>
                            <button onClick={() => { setModal(null); setEditUser(null); }} className="px-4 py-2 rounded-md text-sm text-[#8b949e] hover:bg-[#1e2638] cursor-pointer bg-transparent border-none">Cancel</button>
                            <button form="edit-role-form" type="submit" disabled={saving}
                                className="px-4 py-2 rounded-md text-sm bg-[#3b82f6] text-white hover:bg-[#2563eb] cursor-pointer border-none flex items-center gap-1.5 disabled:opacity-50">
                                {saving && <Loader2 size={13} className="animate-spin" />} Update Role
                            </button>
                        </>
                    }
                >
                    <form id="edit-role-form" onSubmit={handleEditRole} className="space-y-3.5">
                        <div className="flex items-center gap-3 mb-4 pb-4 border-b border-[#21262d]">
                            <Avatar name={editUser.name} size="sm" />
                            <div>
                                <p className="text-sm font-medium text-[#e6edf3]">{editUser.name}</p>
                                <p className="text-xs text-[#6e7681]">{editUser.email}</p>
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs text-[#8b949e] mb-1.5 font-medium">New Role</label>
                            <select className={inputCls} value={editRole} onChange={e => setEditRole(e.target.value as Role)}>
                                <option value="employee">Employee</option>
                                <option value="manager">Manager</option>
                                <option value="admin">Admin</option>
                            </select>
                        </div>
                    </form>
                </Modal>
            )}
        </div>
    );
};

export default UsersPage;
