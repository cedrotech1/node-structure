const express = require("express");
const router = express.Router();
const {GetOrders, CreateOrder, UpdateOrder, DeleteOrder} = require("../controllers/orderController");

router.get("/list", GetOrders);
router.post("/add", CreateOrder);
router.put("/:id", UpdateOrder);
router.delete("/:id", DeleteOrder);

module.exports = router;