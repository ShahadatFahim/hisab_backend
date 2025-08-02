const mongoose = require("mongoose");

const gadgetSchema = new mongoose.Schema({
  name: { type: String, required: true },
  buyPrice: { type: Number, required: true },
  sellPrice: { type: Number, required: true },
  stock: { type: Number, default: 0 },
  dateAdded: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Gadget", gadgetSchema);
