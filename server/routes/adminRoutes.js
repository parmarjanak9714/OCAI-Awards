const express = require("express");
const router = express.Router();

const {
  getDashboardStats,
  getAllNominations,
  updateNominationStatus,
} = require("../controllers/adminController");

const {
  protect,
  adminOnly,
} = require("../middleware/authMiddleware");

router.get("/dashboard", protect, adminOnly, getDashboardStats);

router.get("/nominations", protect, adminOnly, getAllNominations);

router.patch(
  "/nominations/:id/status",
  protect,
  adminOnly,
  updateNominationStatus
);

module.exports = router;