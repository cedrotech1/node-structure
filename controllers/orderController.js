const GetOrders = (req,res) => {
    res.send("Get Orders");
}

const CreateOrder = (req,res) => {
    res.send("Create Order");
}

const UpdateOrder = (req,res) => {
    res.send("Update Order");
}

const DeleteOrder = (req,res) => {
    res.send("Delete Order");
}

module.exports = {
    GetOrders,
    CreateOrder,
    UpdateOrder,
    DeleteOrder
}