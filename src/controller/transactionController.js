const Transaction = require("../models/Transaction");
const User = require("../models/user");
const bcrypt = require("bcryptjs");

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// @desc    Send money via Phone Number OR UPI ID
// @route   POST /api/transactions/send
// @access  Private
const sendMoney = async (req, res) => {
  try {
    const {
      receiverIdentifier: rawReceiverIdentifier,
      receiverId,
      receiverPhone,
      receiverUpiId,
      amount,
      mpin,
    } = req.body; // identifier can be Phone OR UPI ID
    const senderId = req.user._id;
    const receiverIdentifier = String(
      rawReceiverIdentifier ??
        receiverId ??
        receiverPhone ??
        receiverUpiId ??
        "",
    ).trim();

    if (!receiverIdentifier) {
      return res.status(400).json({
        message: "Receiver identifier is required",
      });
    }

    if (!mpin) {
      return res
        .status(400)
        .json({ message: "MPIN is required for transactions" });
    }

    const amountValue = Number(amount);

    if (!Number.isFinite(amountValue) || amountValue <= 0) {
      return res
        .status(400)
        .json({ message: "Amount must be greater than zero" });
    }

    const sender = await User.findById(senderId);

    // Verify MPIN
    if (!sender.mpin) {
      return res.status(400).json({ message: "Please setup your MPIN first" });
    }
    const isMpinCorrect = await bcrypt.compare(mpin.toString(), sender.mpin);
    if (!isMpinCorrect) {
      return res.status(401).json({ message: "Incorrect MPIN" });
    }

    console.log("Receiver Identifier:", receiverIdentifier);

    // Find the receiver either by Phone or UPI ID
    const normalizedIdentifier = receiverIdentifier.toLowerCase();
    let receiver = null;

    if (receiverIdentifier.includes("@")) {
      receiver = await User.findOne({
        upiId: normalizedIdentifier,
      });

      if (!receiver) {
        const upiPrefix = normalizedIdentifier.split("@")[0].trim();

        if (upiPrefix) {
          receiver = await User.findOne({
            upiId: new RegExp(`^${escapeRegex(upiPrefix)}@`, "i"),
          });
        }
      }
    } else {
      receiver = await User.findOne({
        phone: receiverIdentifier,
      });
    }

    console.log("Receiver Found:", receiver);

    if (!receiver) {
      return res
        .status(404)
        .json({ message: "Receiver not found (Invalid Phone/UPI)" });
    }

    if (senderId.toString() === receiver._id.toString()) {
      return res
        .status(400)
        .json({ message: "You cannot send money to yourself" });
    }

    if (sender.balance < amountValue) {
      return res.status(400).json({ message: "Insufficient balance" });
    }

    // Transfer Logic
    sender.balance -= amountValue;
    receiver.balance += amountValue;

    await sender.save();
    await receiver.save();

    // Log the transaction
    const transaction = await Transaction.create({
      sender: senderId,
      receiver: receiver._id,
      type: "TRANSFER",
      amount: amountValue,
      status: "SUCCESS",
    });

    res.status(201).json({
      message: "Money Transfer Successful",
      transaction,
      newBalance: sender.balance,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getTransactionHistory = async (req, res) => {
  try {
    const userId = req.user._id;

    const transactions = await Transaction.find({
      $or: [{ sender: userId }, { receiver: userId }],
    })
      .populate("sender", "name phone upiId")
      .populate("receiver", "name phone upiId")
      .sort({ createdAt: -1 });

    res.json(transactions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { sendMoney, getTransactionHistory };
