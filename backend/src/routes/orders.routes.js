const router = require("express").Router();
const c = require("../controllers/orders.controller");

router.post("/", c.createOrder);
router.get("/", c.getOrders);
router.get("/:id", c.getOrderById);
router.put("/:id", c.updateOrder);
router.delete("/:id", c.deleteOrder);

module.exports = router;
