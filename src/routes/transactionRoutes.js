const express = require("express");

const router = express.Router();

const { protect } = require("../middleware/protect");

const {
  getTransactionHistory,
  sendMoney,
} = require("../controller/transactionController");

router.post("/send", protect, sendMoney);

router.get("/history", protect, getTransactionHistory);

module.exports = router;
