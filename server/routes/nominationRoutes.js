
const express = require("express");
const router = express.Router();

const {
  createNomination,
  getMyNominations,
} = require("../controllers/nominationController");

const { protect } = require("../middleware/authMiddleware");

// Submit a new nomination
router.post("/", protect, createNomination);

// Get logged-in user's nominations
router.get("/me", protect, getMyNominations);

module.exports = router;
