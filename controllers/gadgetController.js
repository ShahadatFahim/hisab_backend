const Gadget = require("../models/Gadget");

exports.createGadget = async (req, res) => {
  try {
    const gadget = new Gadget(req.body);
    await gadget.save();
    res.status(201).json(gadget);
  } catch (err) {
    res.status(400).json({ message: "❌ Error creating gadget" });
  }
};

exports.getAllGadgets = async (req, res) => {
  try {
    const gadgets = await Gadget.find();
    res.json(gadgets);
  } catch (err) {
    res.status(500).json({ message: "❌ Error fetching gadgets" });
  }
};

exports.updateGadget = async (req, res) => {
  try {
    const gadget = await Gadget.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(gadget);
  } catch (err) {
    res.status(400).json({ message: "❌ Error updating gadget" });
  }
};

exports.deleteGadget = async (req, res) => {
  try {
    await Gadget.findByIdAndDelete(req.params.id);
    res.json({ message: "✅ Gadget deleted" });
  } catch (err) {
    res.status(400).json({ message: "❌ Error deleting gadget" });
  }
};

