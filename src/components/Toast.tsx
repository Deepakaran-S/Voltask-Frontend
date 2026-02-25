import React from 'react';
import { X, CheckCircle2, AlertCircle, Info } from 'lucide-react';
import { type ToastType } from '../context/ToastContext';

interface ToastProps {
    message: string;
    type: ToastType;
    onClose: () => void;
}

const Toast: React.FC<ToastProps> = ({ message, type, onClose }) => {
    const configs = {
        success: {
            bg: 'bg-[#1a2e21]',
            border: 'border-[#22c55e]/20',
            icon: <CheckCircle2 size={18} className="text-[#22c55e]" />,
            text: 'text-[#e6edf3]'
        },
        error: {
            bg: 'bg-[#2d1a1a]',
            border: 'border-[#ef4444]/20',
            icon: <AlertCircle size={18} className="text-[#ef4444]" />,
            text: 'text-[#e6edf3]'
        },
        info: {
            bg: 'bg-[#1a2030]',
            border: 'border-[#3b82f6]/20',
            icon: <Info size={18} className="text-[#3b82f6]" />,
            text: 'text-[#e6edf3]'
        }
    };

    const config = configs[type];

    return (
        <div className={`flex items-center gap-3 px-4 py-3 rounded-xl border ${config.bg} ${config.border} shadow-2xl animate-modal min-w-[300px] max-w-md pointer-events-auto`}>
            <div className="flex-shrink-0">{config.icon}</div>
            <p className={`flex-grow text-sm font-medium ${config.text}`}>{message}</p>
            <button
                onClick={onClose}
                title="Close notification"
                className="flex-shrink-0 text-[#6e7681] hover:text-[#e6edf3] transition-colors cursor-pointer p-1 hover:bg-white/5 rounded-md"
            >
                <X size={14} />
            </button>
        </div>
    );
};

export default Toast;
