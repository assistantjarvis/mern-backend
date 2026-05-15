const express = require("express");

const router = express.Router();

const { protect } = require("../middleware/protect");
const { addMoney, payBill } = require("../controller/walletController");

router.post("/add-money", protect, addMoney);
router.post("/pay-bill", protect, payBill);

module.exports = router;
