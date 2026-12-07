const orders = [
    {
        id: 1,
        userId: 1,
        products: [
            { productId: 1, quantity: 1 },
            { productId: 3, quantity: 2 }
        ],
        totalAmount: 40000,
        status: "Pending",
        paymentStatus: "Unpaid"
    },
    {
        id: 2,
        userId: 2,
        products: [
            { productId: 2, quantity: 1 }
        ],
        totalAmount: 45000,
        status: "Processing",
        paymentStatus: "Paid"
    },
    {
        id: 3,
        userId: 1,
        products: [
            { productId: 4, quantity: 2 }
        ],
        totalAmount: 3000,
        status: "Delivered",
        paymentStatus: "Paid"
    }
];

export default orders;