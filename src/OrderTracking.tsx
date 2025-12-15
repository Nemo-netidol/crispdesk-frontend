import { useState, useEffect } from 'react';
import NavBar from './components/NavBar';
import Header from './components/Header';

interface Order {
    id: string;
    customerName: string;
    service: string;
    weight?: string;
    items?: string;
    status: 'to-wash' | 'drying' | 'ready' | 'received';
    timeLeft?: string;
    pickupInfo?: string;
}

const ordersData: Order[] = [
    {
        id: '1235',
        customerName: 'John D.',
        service: 'Express Service',
        weight: '2kg',
        status: 'to-wash',
        timeLeft: '2h left',
    },
    {
        id: '1236',
        customerName: 'Sarah M.',
        service: 'Standard Wash',
        weight: '8kg',
        status: 'drying',
        timeLeft: '4h left',
    },
    {
        id: '1237',
        customerName: 'Mike R.',
        service: 'Dry Clean',
        items: '3 Items',
        status: 'ready',
        pickupInfo: 'Pickup Today',
    },
    {
        id: '1238',
        customerName: 'Emily W.',
        service: 'Blankets',
        items: '2 Pcs',
        status: 'received',
        pickupInfo: 'Tomorrow',
    },
];

type FilterType = 'all' | 'to-wash' | 'drying' | 'ready';

const OrderTracking = () => {
    const [activeFilter, setActiveFilter] = useState<FilterType>('all');
    const [countdown, setCountdown] = useState({ hours: 0, minutes: 45, seconds: 12 });

    useEffect(() => {
        const timer = setInterval(() => {
            setCountdown((prev) => {
                let { hours, minutes, seconds } = prev;
                if (seconds > 0) {
                    seconds--;
                } else if (minutes > 0) {
                    minutes--;
                    seconds = 59;
                } else if (hours > 0) {
                    hours--;
                    minutes = 59;
                    seconds = 59;
                }
                return { hours, minutes, seconds };
            });
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const filteredOrders = ordersData.filter(
        (order) => activeFilter === 'all' || order.status === activeFilter
    );

    const getStatusColor = (status: Order['status']) => {
        switch (status) {
            case 'to-wash':
                return {
                    bg: 'bg-orange-100',
                    text: 'text-orange-600',
                    badgeBg: 'bg-orange-50',
                    badgeText: 'text-orange-700',
                };
            case 'drying':
                return {
                    bg: 'bg-blue-100',
                    text: 'text-blue-600',
                    badgeBg: 'bg-blue-50',
                    badgeText: 'text-blue-700',
                };
            case 'ready':
                return {
                    bg: 'bg-green-100',
                    text: 'text-green-600',
                    badgeBg: 'bg-green-50',
                    badgeText: 'text-green-700',
                };
            case 'received':
                return {
                    bg: 'bg-gray-100',
                    text: 'text-gray-600',
                    badgeBg: 'bg-gray-100',
                    badgeText: 'text-gray-700',
                };
        }
    };

    const getStatusIcon = (status: Order['status']) => {
        switch (status) {
            case 'to-wash':
                return 'water_drop';
            case 'drying':
                return 'mode_fan';
            case 'ready':
                return 'check_circle';
            case 'received':
                return 'hourglass_empty';
        }
    };

    const getStatusLabel = (status: Order['status']) => {
        switch (status) {
            case 'to-wash':
                return 'To Wash';
            case 'drying':
                return 'Drying';
            case 'ready':
                return 'Ready';
            case 'received':
                return 'Received';
        }
    };

    const pad = (n: number) => n.toString().padStart(2, '0');

    return (
        <div className="bg-cloud-dancer min-h-screen flex flex-col font-display text-text-primary w-full overflow-x-hidden pb-24">
            {/* Header */}
            <Header
                title="Order Tracking"
                leftAction={
                    <button className="flex items-center justify-center w-10 h-10 rounded-full bg-transparent border-none cursor-pointer hover:bg-black/5">
                        <span className="material-symbols-outlined">menu</span>
                    </button>
                }
            />

            {/* Main Content */}
            <div className="flex flex-col gap-6 p-4">
                {/* Priority Order Card */}
                <div className="flex flex-col rounded-2xl bg-surface-light shadow-[0_2px_8px_rgba(0,0,0,0.08)] overflow-hidden">
                    <div className="flex items-center justify-between border-b border-gray-200 p-4">
                        <div className="flex flex-col">
                            <span className="text-xs font-bold uppercase tracking-wider text-primary">
                                Highest Priority
                            </span>
                            <span className="text-lg font-bold">Order #1234</span>
                        </div>
                        <div className="rounded-full bg-red-100 px-3 py-1 text-xs font-bold text-red-700">
                            URGENT
                        </div>
                    </div>

                    <div className="flex flex-col">
                        {/* Pickup Time */}
                        <div className="flex flex-col items-center justify-center pt-8 pb-6 px-4">
                            <p className="text-xs font-bold uppercase tracking-widest text-text-secondary mb-2">
                                Scheduled Pickup
                            </p>
                            <div className="flex items-baseline gap-1">
                                <span className="text-6xl font-black tracking-tighter leading-none">
                                    17:30
                                </span>
                                <span className="text-xl font-bold text-text-secondary">PM</span>
                            </div>
                            <div className="mt-3 flex items-center gap-2 rounded-full bg-cloud-dancer px-4 py-1.5">
                                <span className="material-symbols-outlined text-[16px] text-text-secondary">
                                    calendar_today
                                </span>
                                <span className="text-sm font-bold">Today, Oct 24</span>
                            </div>
                        </div>

                        {/* Countdown */}
                        <div className="bg-cloud-dancer/50 border-y border-gray-200 py-5 px-4">
                            <div className="flex flex-col items-center gap-3">
                                <div className="flex items-center gap-2 text-primary">
                                    <span className="material-symbols-outlined text-[20px]">
                                        timelapse
                                    </span>
                                    <p className="text-xs font-bold uppercase tracking-wide">
                                        Time Left
                                    </p>
                                </div>
                                <div className="flex gap-2 sm:gap-4 w-full justify-center">
                                    <div className="flex flex-col items-center gap-1">
                                        <div className="flex size-14 sm:size-16 items-center justify-center rounded-xl bg-white border border-gray-200 shadow-sm">
                                            <p className="text-2xl font-black leading-tight tracking-[-0.015em]">
                                                {pad(countdown.hours)}
                                            </p>
                                        </div>
                                        <p className="text-[10px] font-bold uppercase tracking-wide text-text-secondary">
                                            Hours
                                        </p>
                                    </div>
                                    <div className="flex flex-col items-center justify-start pt-2">
                                        <span className="text-2xl font-bold text-gray-300">:</span>
                                    </div>
                                    <div className="flex flex-col items-center gap-1">
                                        <div className="flex size-14 sm:size-16 items-center justify-center rounded-xl bg-white border border-gray-200 shadow-sm">
                                            <p className="text-2xl font-black leading-tight tracking-[-0.015em]">
                                                {pad(countdown.minutes)}
                                            </p>
                                        </div>
                                        <p className="text-[10px] font-bold uppercase tracking-wide text-text-secondary">
                                            Minutes
                                        </p>
                                    </div>
                                    <div className="flex flex-col items-center justify-start pt-2">
                                        <span className="text-2xl font-bold text-gray-300">:</span>
                                    </div>
                                    <div className="flex flex-col items-center gap-1">
                                        <div className="flex size-14 sm:size-16 items-center justify-center rounded-xl bg-white border border-gray-200 shadow-sm">
                                            <p className="text-2xl font-black leading-tight tracking-[-0.015em] text-primary">
                                                {pad(countdown.seconds)}
                                            </p>
                                        </div>
                                        <p className="text-[10px] font-bold uppercase tracking-wide text-text-secondary">
                                            Seconds
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Order Details & Action */}
                    <div className="flex flex-col gap-4 p-4 pt-4">
                        <div className="flex items-start gap-4">
                            <div className="size-16 shrink-0 rounded-lg bg-gray-100 flex items-center justify-center">
                                <span className="material-symbols-outlined text-3xl text-gray-400">
                                    checkroom
                                </span>
                            </div>
                            <div className="flex flex-col gap-1">
                                <p className="text-base font-bold">Premium Wash & Fold</p>
                                <p className="text-sm text-text-secondary">
                                    5kg • 3 Shirts, 2 Pants, 1 Jacket
                                </p>
                            </div>
                        </div>
                        <button className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-primary hover:bg-primary/90 py-3 text-base font-bold text-text-light shadow-lg shadow-primary/20 transition-all active:scale-[0.98] border-none">
                            <span className="material-symbols-outlined text-[20px]">
                                local_laundry_service
                            </span>
                            <span>Start Washing</span>
                        </button>
                    </div>
                </div>

                {/* Upcoming Queue */}
                <div>
                    <h3 className="text-xl font-bold leading-tight tracking-tight mb-4">
                        Upcoming Queue
                    </h3>
                    <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 mb-2">
                        {(['all', 'to-wash', 'drying', 'ready'] as FilterType[]).map((filter) => (
                            <button
                                key={filter}
                                onClick={() => setActiveFilter(filter)}
                                className={`flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full px-4 transition-colors border-none cursor-pointer text-sm font-medium ${activeFilter === filter
                                    ? 'bg-text-primary text-text-light'
                                    : 'bg-surface-light border border-gray-200 text-text-primary hover:bg-gray-50'
                                    }`}
                            >
                                {filter === 'all'
                                    ? 'All Orders'
                                    : filter === 'to-wash'
                                        ? 'To Wash'
                                        : filter.charAt(0).toUpperCase() + filter.slice(1)}
                            </button>
                        ))}
                    </div>

                    <div className="flex flex-col gap-3">
                        {filteredOrders.map((order) => {
                            const colors = getStatusColor(order.status);
                            return (
                                <div
                                    key={order.id}
                                    className={`group relative flex items-center justify-between rounded-xl bg-surface-light p-3 shadow-sm transition-all active:scale-[0.99] ${order.status === 'received' ? 'opacity-60' : ''
                                        }`}
                                >
                                    <div className="flex items-center gap-3">
                                        <div
                                            className={`flex size-12 shrink-0 items-center justify-center rounded-lg ${colors.bg} ${colors.text}`}
                                        >
                                            <span className="material-symbols-outlined">
                                                {getStatusIcon(order.status)}
                                            </span>
                                        </div>
                                        <div className="flex flex-col">
                                            <p className="text-sm font-bold">
                                                Order #{order.id}{' '}
                                                <span className="text-xs font-normal text-text-secondary">
                                                    • {order.customerName}
                                                </span>
                                            </p>
                                            <p className="text-xs font-medium text-text-secondary">
                                                {order.service} • {order.weight || order.items}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex flex-col items-end gap-1">
                                        <div
                                            className={`flex items-center gap-1 rounded-md px-2 py-1 text-xs font-bold ${colors.badgeBg} ${colors.badgeText}`}
                                        >
                                            {order.timeLeft && (
                                                <span className="material-symbols-outlined text-[14px]">
                                                    schedule
                                                </span>
                                            )}
                                            {order.timeLeft ||
                                                (order.status === 'ready'
                                                    ? 'Ready'
                                                    : order.pickupInfo)}
                                        </div>
                                        <span className="text-[10px] font-medium text-text-secondary">
                                            {order.status === 'received'
                                                ? order.pickupInfo
                                                : getStatusLabel(order.status)}
                                        </span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Bottom Navigation */}
            <NavBar />
        </div>
    );
};

export default OrderTracking;
