import type { ClothType, ClothTypeAPI, OrderCreate, OrderCreatePayLoad } from "../interface";

const apiURL = import.meta.env.VITE_API_URL

export function toOrderCreatePayLoad(order: OrderCreate): OrderCreatePayLoad {
    return {
        expected_pickup_time: order.expectedPickupTime.toISOString(),
        member_id: order.memberId,
        order_items: order.orderItems.map(item=> ({
            cloth_type_id: item.clothTypeId,
            quantity: item.quantity
        })),
        phone_number: order.phoneNumber,
    }
}

export async function createOrder(order: OrderCreatePayLoad) {
    const response = await fetch(`${apiURL}/order`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(order)
    })

    if (!response.ok) {
        console.error("Error creating order");
        return;
    }

    const res = await response.json();
    console.log("Successfully created order:", res);
}

function toClothType(api: ClothTypeAPI): ClothType {

    return {
        id: api.cloth_type_id,
        name: api.name,
        defaultPrice: api.default_price

    }
}

export async function fetchClothPrice() {
    const response = await fetch(`${apiURL}/clothtype`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    })

    if (!response.ok) {
        console.error("Error fetching price information");
    }

    const clothTypeData = await response.json()
    console.log(clothTypeData)
    const clothTypes = clothTypeData.map(toClothType)
    console.log(clothTypes)
    return clothTypes
}