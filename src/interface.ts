export interface ClothType {
    id: number;
    name: string;
    defaultPrice: number;
}

export interface OrderItemUI {
    id: number;
    clothType: ClothType;
    quantity: number;
}

export interface OrderItem { // DTO to backend
    clothTypeId: number;
    quantity: number;
}

export interface OrderCreate {
    expectedPickupTime: Date;
    memberId: number | null;
    orderItems: OrderItem[];
    phoneNumber: string | null;
}

export interface OrderCreatePayLoad { // DTO to make frontend payload compat with backend request model
    expected_pickup_time: string;
    member_id: number | null;
    order_items: {
        cloth_type_id: number,
        quantity: number
    }[];
    phone_number: string | null

}

export interface ClothTypeAPI {
    cloth_type_id: number;
    name: string;
    default_price: number;
}