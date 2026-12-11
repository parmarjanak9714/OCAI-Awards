
const express = require("express");
const router = express.Router();

const {
  getAwards,
  createAward,
  updateAward,
} = require("../controllers/awardController");

const {
  protect,
  adminOnly,
} = require("../middleware/authMiddleware");

router.get("/", getAwards);

router.post("/", protect, adminOnly, createAward);

router.patch("/:id", protect, adminOnly, updateAward);

module.exports = router;
