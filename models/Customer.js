const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema({
  type: { type: String, enum: ["credit", "debit"], required: true },
  amount: { type: Number, required: true },
  note: { type: String },
  portal: { type: String }, // Bkash/Nagad/Upay etc.
  date: { type: Date, default: Date.now }
});

const customerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String },
  address: { type: String },
  transactions: [transactionSchema]
});

module.exports = mongoose.model("Customer", customerSchema);

