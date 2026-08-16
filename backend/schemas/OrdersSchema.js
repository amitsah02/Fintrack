const { Schema } = require("mongoose");

const OrdersSchema = new Schema({
  userId: String, // User name or email
  stockName: String, // Stock symbol/name
  qty: Number,
  price: Number,
  mode: String,
  createdAt: { type: Date, default: Date.now },
});

module.exports = { OrdersSchema };
