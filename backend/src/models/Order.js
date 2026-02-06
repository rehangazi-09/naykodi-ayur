const mongoose = require("mongoose");

module.exports = mongoose.model(
  "Order",
  new mongoose.Schema({
    products: Array,
    total: Number,
    paymentId: String,
    userId: String,
  })
);
