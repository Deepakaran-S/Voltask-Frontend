import React, { useState } from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';

const DashboardLayout: React.FC = () => {
    const { isAuthenticated, user } = useAuth();
    const [collapsed, setCollapsed] = useState(false);

    if (!isAuthenticated) return <Navigate to="/login" replace />;
    if (user?.must_change_password) return <Navigate to="/change-password" replace />;

    return (
        <div className="flex min-h-screen bg-[#0d1117]">
            <Sidebar collapsed={collapsed} onToggle={() => setCollapsed(c => !c)} />
            <main className="flex-1 p-8 overflow-y-auto min-w-0">
                <Outlet />
            </main>
        </div>
    );
};

export default DashboardLayout;
