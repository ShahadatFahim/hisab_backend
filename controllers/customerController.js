const Customer = require("../models/Customer");

exports.createCustomer = async (req, res) => {
  try {
    const customer = new Customer(req.body);
    await customer.save();
    res.status(201).json(customer);
  } catch (err) {
    res.status(400).json({ message: "❌ Error creating customer" });
  }
};

exports.getAllCustomers = async (req, res) => {
  try {
    const customers = await Customer.find();
    res.json(customers);
  } catch (err) {
    res.status(500).json({ message: "❌ Error fetching customers" });
  }
};

exports.getCustomerById = async (req, res) => {
  try {
    const customer = await Customer.findById(req.params.id);
    res.json(customer);
  } catch (err) {
    res.status(404).json({ message: "❌ Customer not found" });
  }
};

exports.updateCustomer = async (req, res) => {
  try {
    const customer = await Customer.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(customer);
  } catch (err) {
    res.status(400).json({ message: "❌ Error updating customer" });
  }
};

exports.deleteCustomer = async (req, res) => {
  try {
    await Customer.findByIdAndDelete(req.params.id);
    res.json({ message: "✅ Customer deleted" });
  } catch (err) {
    res.status(400).json({ message: "❌ Error deleting customer" });
  }
};

// ➕ Add Transaction to Customer
exports.addTransaction = async (req, res) => {
  try {
    const customer = await Customer.findById(req.params.id);
    customer.transactions.push(req.body);
    await customer.save();
    res.json(customer);
  } catch (err) {
    res.status(400).json({ message: "❌ Error adding transaction" });
  }
};

