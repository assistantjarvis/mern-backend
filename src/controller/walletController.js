const User = require("../models/user");

const toPositiveAmount = (value) => {
  const amount = Number(value);
  return Number.isFinite(amount) && amount > 0 ? amount : null;
};

const addMoney = async (req, res) => {
  try {
    const amount = toPositiveAmount(req.body.amount);

    if (!amount) {
      return res.status(400).json({
        message: "Amount must be greater than zero",
      });
    }

    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    user.balance += amount;
    await user.save();

    return res.status(200).json({
      message: "Money added successfully",
      newBalance: user.balance,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

const payBill = async (req, res) => {
  try {
    const amount = toPositiveAmount(req.body.amount);

    if (!amount) {
      return res.status(400).json({
        message: "Amount must be greater than zero",
      });
    }

    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    if (user.balance < amount) {
      return res.status(400).json({
        message: "Insufficient balance",
      });
    }

    user.balance -= amount;
    await user.save();

    return res.status(200).json({
      message: "Bill paid successfully",
      newBalance: user.balance,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = { payBill, addMoney };
