
const Nomination = require("../models/Nomination");
const Award = require("../models/Award");

const createNomination = async (req, res) => {
  try {
    const {
      nomineeType,
      nomineeName,
      award,
      ageGroup,
      mobile,
      email,
      socialProfileUrl,
      biography,
      guardianInfo,
    } = req.body;

    // Required fields validation
    if (
      !nomineeType ||
      !nomineeName ||
      !award ||
      !ageGroup ||
      !mobile ||
      !email ||
      !socialProfileUrl ||
      !biography
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields",
      });
    }

    // Check nominee type
    if (!["Self", "Someone"].includes(nomineeType)) {
      return res.status(400).json({
        success: false,
        message: "Invalid nominee type",
      });
    }

    // Guardian information for age group 8-17
    const isMinor = /8\s*[-–]\s*17/.test(ageGroup);

    if (isMinor && !guardianInfo) {
      return res.status(400).json({
        success: false,
        message: "Parent or legal guardian information is required",
      });
    }

    // Check award exists and is active
    const selectedAward = await Award.findOne({
      _id: award,
      isActive: true,
    });

    if (!selectedAward) {
      return res.status(404).json({
        success: false,
        message: "Award not found or inactive",
      });
    }

    // Get user's previous nominations
    const userNominations = await Nomination.find({
      user: req.user._id,
    });

    // Prevent duplicate nomination in same award
    const alreadyNominated = userNominations.some(
      (item) => item.award.toString() === award
    );

    if (alreadyNominated) {
      return res.status(409).json({
        success: false,
        message: "You have already nominated in this award category",
      });
    }

    // Maximum two distinct award categories
    const distinctAwards = new Set(
      userNominations.map((item) => item.award.toString())
    );

    if (distinctAwards.size >= 2) {
      return res.status(400).json({
        success: false,
        message: "You can nominate in maximum two award categories",
      });
    }

    // Generate unique nomination ID
    const nominationId =
      `OCAI-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;

    const nomination = await Nomination.create({
      nominationId,
      user: req.user._id,
      nomineeType,
      nomineeName,
      award,
      ageGroup,
      mobile,
      email,
      socialProfileUrl,
      biography,
      guardianInfo: isMinor ? guardianInfo : "",
    });

    res.status(201).json({
      success: true,
      message: "Nomination submitted successfully",
      nomination,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getMyNominations = async (req, res) => {
  try {
    const nominations = await Nomination.find({
      user: req.user._id,
    })
      .populate("award", "title")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: nominations.length,
      nominations,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createNomination,
  getMyNominations,
};
