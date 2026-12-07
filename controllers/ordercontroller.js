import orders from '../data/orders.js';

const getAllOrders = (req, res) => {
    res.json(orders);
};

//Get order by Id
const getOrderById = (req, res) => {
    const id = Number(req.params.id);
    const order = order.find(order => order.id)
}



export {getAllOrders};