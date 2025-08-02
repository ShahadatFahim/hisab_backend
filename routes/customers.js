const express = require("express");
const router = express.Router();
const {
  createCustomer,
  getAllCustomers,
  getCustomerById,
  updateCustomer,
  deleteCustomer,
  addTransaction
} = require("../controllers/customerController");

const { verifyToken } = require("../utils/jwt");

// সব রাউটের জন্য admin auth লাগবে
router.use(verifyToken);

// কাস্টমার CRUD
router.post("/", createCustomer);
router.get("/", getAllCustomers);
router.get("/:id", getCustomerById);
router.put("/:id", updateCustomer);
router.delete("/:id", deleteCustomer);

// ট্রানজাকশন যোগ
router.post("/:id/transactions", addTransaction);

module.exports = router;

