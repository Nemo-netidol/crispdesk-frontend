import { useState } from 'react';

interface AddMemberFormProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (member: { name: string; phone: string; quota: number }) => void;
}

const AddMemberForm = ({ isOpen, onClose, onSubmit }: AddMemberFormProps) => {
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [quota, setQuota] = useState(40);
    const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});

    const validateForm = () => {
        const newErrors: { name?: string; phone?: string } = {};

        if (!name.trim()) {
            newErrors.name = 'Name is required';
        }

        if (!phone.trim()) {
            newErrors.phone = 'Phone number is required';
        } else if (!/^[0-9-]+$/.test(phone)) {
            newErrors.phone = 'Invalid phone format';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = () => {
        if (validateForm()) {
            onSubmit({ name: name.trim(), phone: phone.trim(), quota });
            // Reset form
            setName('');
            setPhone('');
            setQuota(40);
            setErrors({});
            onClose();
        }
    };

    const handleClose = () => {
        setName('');
        setPhone('');
        setQuota(40);
        setErrors({});
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                onClick={handleClose}
            />

            {/* Modal Content */}
            <div className="relative bg-surface-light rounded-2xl shadow-xl max-w-md w-full p-6 max-h-[90vh] overflow-y-auto">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                            <span className="material-symbols-outlined text-2xl text-primary">
                                person_add
                            </span>
                        </div>
                        <h2 className="text-xl font-bold text-text-primary">Add New Member</h2>
                    </div>
                    <button
                        onClick={handleClose}
                        className="p-2 rounded-full hover:bg-gray-100 border-none bg-transparent cursor-pointer transition-colors"
                    >
                        <span className="material-symbols-outlined text-text-secondary">close</span>
                    </button>
                </div>

                {/* Form */}
                <div className="space-y-5">
                    {/* Name Field */}
                    <div className="flex flex-col gap-2">
                        <label className="text-xs font-bold text-text-secondary uppercase tracking-wider">
                            Member Name <span className="text-error">*</span>
                        </label>
                        <div className={`flex items-center rounded-xl bg-cloud-dancer px-3 h-12 transition-all ${errors.name ? 'ring-2 ring-error' : 'focus-within:ring-1 focus-within:ring-primary/50'}`}>
                            <span className="material-symbols-outlined text-primary mr-3 shrink-0">badge</span>
                            <input
                                type="text"
                                className="w-full bg-transparent border-none p-0 text-base font-medium focus:ring-0 outline-none placeholder:text-text-secondary"
                                placeholder="Enter member name"
                                value={name}
                                onChange={(e) => {
                                    setName(e.target.value);
                                    if (errors.name) setErrors({ ...errors, name: undefined });
                                }}
                            />
                        </div>
                        {errors.name && (
                            <span className="text-xs text-error flex items-center gap-1">
                                <span className="material-symbols-outlined text-sm">error</span>
                                {errors.name}
                            </span>
                        )}
                    </div>

                    {/* Phone Field */}
                    <div className="flex flex-col gap-2">
                        <label className="text-xs font-bold text-text-secondary uppercase tracking-wider">
                            Phone Number <span className="text-error">*</span>
                        </label>
                        <div className={`flex items-center rounded-xl bg-cloud-dancer px-3 h-12 transition-all ${errors.phone ? 'ring-2 ring-error' : 'focus-within:ring-1 focus-within:ring-primary/50'}`}>
                            <span className="material-symbols-outlined text-primary mr-3 shrink-0">call</span>
                            <input
                                type="tel"
                                className="w-full bg-transparent border-none p-0 text-base font-medium focus:ring-0 outline-none placeholder:text-text-secondary"
                                placeholder="08x-xxx-xxxx"
                                value={phone}
                                onChange={(e) => {
                                    setPhone(e.target.value);
                                    if (errors.phone) setErrors({ ...errors, phone: undefined });
                                }}
                            />
                        </div>
                        {errors.phone && (
                            <span className="text-xs text-error flex items-center gap-1">
                                <span className="material-symbols-outlined text-sm">error</span>
                                {errors.phone}
                            </span>
                        )}
                    </div>

                    {/* Quota Field */}
                    <div className="flex flex-col gap-2">
                        <label className="text-xs font-bold text-text-secondary uppercase tracking-wider">
                            Contract Quota (Items)
                        </label>
                        <div className="flex items-center w-full rounded-xl bg-cloud-dancer p-1.5 gap-2">
                            <button
                                onClick={() => setQuota(Math.max(1, quota - 5))}
                                className="flex h-10 w-12 items-center justify-center rounded-lg bg-surface-light shadow-sm text-primary hover:bg-gray-50 active:scale-95 transition-all border-none cursor-pointer disabled:opacity-50"
                                disabled={quota <= 5}
                            >
                                <span className="material-symbols-outlined text-xl">remove</span>
                            </button>
                            <div className="flex-1 flex flex-col items-center">
                                <input
                                    className="w-full bg-transparent border-none text-center text-lg font-bold focus:ring-0 outline-none"
                                    type="number"
                                    min="1"
                                    value={quota}
                                    onChange={(e) => setQuota(Math.max(1, parseInt(e.target.value) || 1))}
                                />
                                <span className="text-xs text-text-secondary">items per contract</span>
                            </div>
                            <button
                                onClick={() => setQuota(quota + 5)}
                                className="flex h-10 w-12 items-center justify-center rounded-lg bg-primary shadow-sm text-text-light hover:opacity-90 active:scale-95 transition-all border-none cursor-pointer"
                            >
                                <span className="material-symbols-outlined text-xl">add</span>
                            </button>
                        </div>
                        <p className="text-xs text-text-secondary flex items-center gap-1">
                            <span className="material-symbols-outlined text-sm">info</span>
                            Default quota is 40 items. Adjust as needed.
                        </p>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 mt-8">
                    <button
                        onClick={handleClose}
                        className="flex-1 py-3 px-4 rounded-xl bg-gray-100 text-text-primary font-semibold border-none cursor-pointer hover:bg-gray-200 active:scale-[0.98] transition-all"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSubmit}
                        className="flex-1 py-3 px-4 rounded-xl bg-primary text-text-light font-bold border-none cursor-pointer shadow-md hover:opacity-90 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                    >
                        <span className="material-symbols-outlined text-xl">person_add</span>
                        Add Member
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AddMemberForm;
