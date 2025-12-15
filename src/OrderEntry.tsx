import { useEffect, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
import NavBar from './components/NavBar';
import Header from './components/Header';
import Modal from './components/Modal';
import type { OrderItem, ClothType, OrderCreate, OrderItemUI } from './interface'
import { createOrder, fetchClothPrice, toOrderCreatePayLoad } from './services/OrderService';



const OrderEntry = () => {
    // const navigate = useNavigate();
    const [customerPhone, setCustomerPhone] = useState('');
    const [selectedClothType, setSelectedClothType] = useState<ClothType | null>(null);
    const [quantity, setQuantity] = useState(1);
    const [pickupTime, setPickupTime] = useState('');
    const [orderItems, setOrderItems] = useState<OrderItemUI[]>([]);
    const [clothTypes, setClothTypes] = useState<ClothType[]>([])
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalMessage, setModalMessage] = useState('');
    const [modalType, setModalType] = useState<'success' | 'warning' | 'error' | 'info'>('error');

    const handleAddItem = () => {
        if (!selectedClothType) {
            console.error("No cloth type selected");
            return;
        }
        const newItem: OrderItemUI = {
            id: Date.now(),
            clothType: selectedClothType,
            quantity: quantity,
        };
        setOrderItems([...orderItems, newItem]);
        setQuantity(1);
    };

    const handleRemoveItem = (id: number) => {
        setOrderItems(orderItems.filter(item => item.id !== id));
    };

    const totalAmount = orderItems.reduce(
        (sum, item) => sum + item.clothType.defaultPrice * item.quantity,
        0
    );

    const totalItems = orderItems.reduce((sum, item) => sum + item.quantity, 0);

    function handleOrder() {
        // Validation
        if (orderItems.length === 0) {
            setModalMessage('Please add at least one item to the order.');
            setModalType('error');
            setIsModalOpen(true);
            return;
        }

        if (!pickupTime) {
            setModalMessage('Please select an expected pickup time.');
            setModalType('error');
            setIsModalOpen(true);
            return;
        }

        const payloadItems: OrderItem[] = orderItems.map((item) => ({
            clothTypeId: item.clothType.id,
            quantity: item.quantity

        }));
        const order: OrderCreate = {
            orderItems: payloadItems,
            expectedPickupTime: new Date(pickupTime),
            memberId: null,
            phoneNumber: customerPhone.trim() === "" ? null : customerPhone
        }

        const payload = toOrderCreatePayLoad(order);
        console.log(payload)

        createOrder(payload);

        // Show success message
        setModalMessage('Order created successfully!');
        setModalType('success');
        setIsModalOpen(true);
    }

    useEffect(() => {
        const setClothTypeData = async () => {
            const clothTypes = await fetchClothPrice();
            setClothTypes(clothTypes)
            setSelectedClothType(clothTypes[0]);
        }
        setClothTypeData();
    }, [])

    return (
        <div className="bg-cloud-dancer min-h-screen flex flex-col font-display text-text-primary w-full overflow-x-hidden pb-60">
            {/* Header */}
            <Header
                title="New Order"
            />

            {/* Customer Phone Section */}
            <section className="mt-2 px-4">
                <div className="bg-surface-light rounded-2xl p-4 shadow-sm">
                    <label className="flex flex-col w-full">
                        <p className="text-sm font-semibold pb-2">
                            Customer Phone <span className="text-text-secondary font-normal">(Optional)</span>
                        </p>
                        <div className="flex w-full items-stretch rounded-xl bg-cloud-dancer focus-within:ring-2 focus-within:ring-primary/50 transition-all overflow-hidden">
                            <input
                                className="flex w-full min-w-0 flex-1 bg-transparent border-none h-12 px-4 text-base text-text-primary placeholder:text-text-secondary focus:ring-0 outline-none"
                                placeholder="08x-xxx-xxxx"
                                type="tel"
                                value={customerPhone}
                                onChange={(e) => setCustomerPhone(e.target.value)}
                            />
                            <div className="flex items-center justify-center pr-4">
                                <span className="material-symbols-outlined text-text-secondary">search</span>
                            </div>
                        </div>
                    </label>
                </div>
            </section>

            {/* Add New Item Section */}
            <section className="mt-4 px-4">
                <div className="bg-surface-light rounded-2xl p-5 shadow-sm">
                    <div className="flex items-center justify-between mb-4 border-b border-gray-100 pb-3">
                        <h3 className="text-sm font-bold uppercase tracking-wide">Add New Item</h3>
                        <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-full">Step 1</span>
                    </div>
                    <div className="space-y-5">
                        {/* Cloth Type Select */}
                        <div className="flex flex-col gap-2">
                            <label className="text-xs font-bold text-text-secondary uppercase tracking-wider">Cloth Type</label>
                            <div className="relative">
                                <div className="flex w-full items-center rounded-xl bg-cloud-dancer px-3 h-12 focus-within:ring-1 focus-within:ring-primary/50 transition-all">
                                    <span className="material-symbols-outlined text-primary mr-3 shrink-0">checkroom</span>
                                    {selectedClothType && <select
                                        className="w-full bg-transparent border-none p-0 pr-8 text-base font-medium cursor-pointer focus:ring-0 outline-none appearance-none"
                                        value={selectedClothType.id}
                                        onChange={(e) => {
                                            const cloth = clothTypes.find(c => c.id === Number(e.target.value));
                                            if (cloth) setSelectedClothType(cloth);
                                        }}
                                    >
                                        {clothTypes.map((cloth) => (
                                            <option key={cloth.id} value={cloth.id}>
                                                {cloth.name} ({cloth.defaultPrice.toFixed(2)}฿)
                                            </option>
                                        ))}
                                    </select>}

                                    <span className="material-symbols-outlined text-text-secondary pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">expand_more</span>
                                </div>
                            </div>
                        </div>

                        {/* Quantity */}
                        <div className="flex flex-col gap-2">
                            <label className="text-xs font-bold text-text-secondary uppercase tracking-wider">Quantity</label>
                            <div className="flex items-center w-full rounded-xl bg-cloud-dancer p-1.5 gap-2">
                                <button
                                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                    className="flex h-10 w-12 items-center justify-center rounded-lg bg-surface-light shadow-sm text-primary hover:bg-gray-50 active:scale-95 transition-all border-none cursor-pointer disabled:opacity-50"
                                    disabled={quantity <= 1}
                                >
                                    <span className="material-symbols-outlined text-xl">remove</span>
                                </button>
                                <input
                                    className="flex-1 min-w-0 bg-transparent border-none text-center text-lg font-bold focus:ring-0 outline-none"
                                    type="number"
                                    min="1"
                                    value={quantity}
                                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                                />
                                <button
                                    onClick={() => setQuantity(quantity + 1)}
                                    className="flex h-10 w-12 items-center justify-center rounded-lg bg-primary shadow-sm text-text-light hover:opacity-90 active:scale-95 transition-all border-none cursor-pointer"
                                >
                                    <span className="material-symbols-outlined text-xl">add</span>
                                </button>
                            </div>
                        </div>

                        {/* Add Item Button */}
                        <button
                            onClick={handleAddItem}
                            className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary text-text-light p-4 shadow-lg shadow-primary/20 transition-all hover:opacity-90 active:scale-[0.98] mt-2 border-none cursor-pointer"
                        >
                            <span className="material-symbols-outlined text-[22px]">playlist_add</span>
                            <span className="font-bold text-lg">Add Item to Order</span>
                        </button>
                    </div>
                </div>
            </section>

            {/* Expected Pickup Time Section */}
            <section className="mt-4 px-4">
                <div className="bg-surface-light rounded-2xl p-5 shadow-sm">
                    <div className="flex items-center justify-between mb-4 border-b border-gray-100 pb-3">
                        <h3 className="text-sm font-bold uppercase tracking-wide">Expected Pickup Time</h3>
                        <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-full">Step 2</span>
                    </div>
                    <div className="flex flex-col gap-2">
                        <label className="text-xs font-bold text-text-secondary uppercase tracking-wider">
                            Select Date & Time
                        </label>
                        <div className="relative">
                            <div className="flex w-full items-center rounded-xl bg-cloud-dancer px-3 h-12 focus-within:ring-1 focus-within:ring-primary/50 transition-all">
                                <span className="material-symbols-outlined text-primary mr-3 shrink-0">schedule</span>
                                <input
                                    type="datetime-local"
                                    className="w-full bg-transparent border-none p-0 text-base font-medium cursor-pointer focus:ring-0 outline-none"
                                    value={pickupTime}
                                    onChange={(e) => setPickupTime(e.target.value)}
                                />
                            </div>
                        </div>
                        {pickupTime && (
                            <p className="text-sm text-text-secondary mt-1">
                                <span className="material-symbols-outlined text-[16px] align-middle mr-1">info</span>
                                Customer will pick up on: {new Date(pickupTime).toLocaleString()}
                            </p>
                        )}
                    </div>
                </div>
            </section>

            {/* Order Items List */}
            <section className="mt-6 px-4 flex flex-col gap-3 pb-4">
                <div className="flex items-center justify-between px-1">
                    <h3 className="text-sm font-bold uppercase tracking-wide">Order Items ({orderItems.length})</h3>
                </div>
                <div className="flex flex-col gap-3">
                    {orderItems.map((item, index) => (
                        <div
                            key={item.id}
                            className="bg-surface-light rounded-xl p-4 shadow-sm hover:shadow-md transition-all flex justify-between items-center"
                        >
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-cloud-dancer flex items-center justify-center text-primary text-xs font-bold">
                                    {index + 1}
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-base font-semibold">
                                        {item.clothType.name}
                                        <span className="text-text-secondary font-normal text-sm ml-1">x {item.quantity}</span>
                                    </span>
                                    <span className="text-sm text-text-secondary">@ ${item.clothType.defaultPrice.toFixed(2)}</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="text-lg font-bold">${(item.clothType.defaultPrice * item.quantity).toFixed(2)}</span>
                                <button
                                    onClick={() => handleRemoveItem(item.id)}
                                    className="text-text-secondary hover:text-error transition-colors p-2 rounded-full hover:bg-error-light border-none bg-transparent cursor-pointer"
                                >
                                    <span className="material-symbols-outlined text-xl">delete</span>
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Fixed Bottom Summary */}
            <div className="fixed bottom-[80px] left-0 right-0 max-w-md mx-auto z-20">
                <div className="h-6 from-black/5 to-transparent pointer-events-none" />
                <div className="bg-surface-light px-5 py-5 rounded-t-3xl shadow-lg border-t border-gray-100">
                    <div className="flex justify-between items-end mb-4">
                        <div className="flex flex-col gap-1">
                            <span className="text-sm font-medium text-text-secondary">Total ({totalItems} items)</span>
                            <span className="text-3xl font-bold tracking-tight">${totalAmount.toFixed(2)}</span>
                        </div>
                        <span className="text-xs text-primary font-bold bg-primary/10 px-2.5 py-1 rounded-full whitespace-nowrap">
                            Est. Time: 2 days
                        </span>
                    </div>
                    <button onClick={handleOrder} className="w-full bg-primary hover:opacity-90 text-text-light font-bold py-4 px-4 rounded-xl shadow-lg shadow-primary/30 active:scale-[0.98] transition-all flex items-center justify-center gap-2 text-lg border-none cursor-pointer">
                        <span className="material-symbols-outlined text-2xl">check_circle</span>
                        Confirm Order
                    </button>
                </div>
            </div>

            {/* Bottom Navigation */}
            <NavBar />

            {/* Notification Modal */}
            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                text={modalMessage}
                type={modalType}
            />
        </div>
    );
};

export default OrderEntry;
