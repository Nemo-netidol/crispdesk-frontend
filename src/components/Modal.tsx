import { useEffect } from 'react';

export type ModalType = 'success' | 'warning' | 'error' | 'info';

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    text: string;
    type?: ModalType;
    title?: string;
}

const Modal = ({ isOpen, onClose, text, type = 'info', title }: ModalProps) => {
    // Close on escape key
    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        if (isOpen) {
            document.addEventListener('keydown', handleEscape);
            document.body.style.overflow = 'hidden';
        }
        return () => {
            document.removeEventListener('keydown', handleEscape);
            document.body.style.overflow = 'unset';
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    const getTypeStyles = () => {
        switch (type) {
            case 'success':
                return {
                    icon: 'check_circle',
                    iconBg: 'bg-success/10',
                    iconColor: 'text-success',
                    buttonBg: 'bg-success',
                };
            case 'warning':
                return {
                    icon: 'warning',
                    iconBg: 'bg-warning/10',
                    iconColor: 'text-warning',
                    buttonBg: 'bg-warning',
                };
            case 'error':
                return {
                    icon: 'error',
                    iconBg: 'bg-error/10',
                    iconColor: 'text-error',
                    buttonBg: 'bg-error',
                };
            case 'info':
            default:
                return {
                    icon: 'info',
                    iconBg: 'bg-primary/10',
                    iconColor: 'text-primary',
                    buttonBg: 'bg-primary',
                };
        }
    };

    const getDefaultTitle = () => {
        switch (type) {
            case 'success': return 'Success';
            case 'warning': return 'Warning';
            case 'error': return 'Error';
            case 'info':
            default: return 'Notice';
        }
    };

    const styles = getTypeStyles();
    const displayTitle = title || getDefaultTitle();

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                onClick={onClose}
            />

            {/* Modal Content */}
            <div className="relative bg-surface-light rounded-2xl shadow-xl max-w-sm w-full p-6 animate-in fade-in zoom-in duration-200">
                {/* Icon */}
                <div className="flex justify-center mb-4">
                    <div className={`w-16 h-16 rounded-full ${styles.iconBg} flex items-center justify-center`}>
                        <span className={`material-symbols-outlined text-4xl ${styles.iconColor}`}>
                            {styles.icon}
                        </span>
                    </div>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-center text-text-primary mb-2">
                    {displayTitle}
                </h3>

                {/* Message */}
                <p className="text-center text-text-secondary mb-6">
                    {text}
                </p>

                {/* Close Button */}
                <button
                    onClick={onClose}
                    className={`w-full ${styles.buttonBg} text-text-light font-bold py-3 px-4 rounded-xl shadow-md hover:opacity-90 active:scale-[0.98] transition-all border-none cursor-pointer`}
                >
                    OK
                </button>
            </div>
        </div>
    );
};

export default Modal;
