import React from 'react';
import { X } from 'lucide-react';

interface ModalProps {
    title: string;
    onClose: () => void;
    children: React.ReactNode;
    footer?: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({ title, onClose, children, footer }) => (
    <div
        className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4"
        onClick={(e) => e.target === e.currentTarget && onClose()}
    >
        <div className="bg-[#1a2030] border border-[#21262d] rounded-2xl p-7 w-full max-w-[480px] animate-modal">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-[#e6edf3]">{title}</h2>
                <button
                    onClick={onClose}
                    className="w-8 h-8 flex items-center justify-center rounded-md text-[#6e7681] hover:bg-[#1e2638] hover:text-[#e6edf3] transition-all cursor-pointer border-none bg-transparent"
                >
                    <X size={16} />
                </button>
            </div>
            <div>{children}</div>
            {footer && <div className="flex gap-2.5 justify-end mt-6">{footer}</div>}
        </div>
    </div>
);

export default Modal;
