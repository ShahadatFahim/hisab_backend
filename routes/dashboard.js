const express = require('express');
const router = express.Router();
const Customer = require('../models/Customer');

// Dashboard route
router.get('/', async (req, res) => {
  try {
    const totalCustomers = await Customer.countDocuments();

    // এখানে ধরলাম তোমার Customer model-এ transactions আছে
    // transactions থেকে debit-credit হিসাব করা যেতে পারে

    const customers = await Customer.find();

    let totalDebit = 0;
    let totalCredit = 0;

    customers.forEach(customer => {
      customer.transactions.forEach(txn => {
        if (txn.type === 'debit') {
          totalDebit += txn.amount;
        } else if (txn.type === 'credit') {
          totalCredit += txn.amount;
        }
      });
    });

    const balance = totalCredit - totalDebit;

    res.json({
      totalCustomers,
      totalDebit,
      totalCredit,
      balance,
    });
  } catch (error) {
    res.status(500).json({ message: "Error fetching dashboard data" });
  }
});

module.exports = router;
