const express = require("express");
const router = express.Router();
const {
  createGadget,
  getAllGadgets,
  updateGadget,
  deleteGadget
} = require("../controllers/gadgetController");

const { verifyToken } = require("../utils/jwt");

// সব রাউট প্রোটেক্টেড
router.use(verifyToken);

router.post("/", createGadget);
router.get("/", getAllGadgets);
router.put("/:id", updateGadget);
router.delete("/:id", deleteGadget);

module.exports = router;

