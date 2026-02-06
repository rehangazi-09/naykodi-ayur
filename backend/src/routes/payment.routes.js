const express = require("express");
const razorpay = require("../config/razorpay");

const router = express.Router();

router.post("/create-order", async (req, res) => {
  const order = await razorpay.orders.create({
    amount: req.body.amount * 100,
    currency: "INR",
  });
  res.json(order);
});

module.exports = router;
