
const User = require("../models/User");
const Nomination = require("../models/Nomination");

const getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();

    const totalNominations = await Nomination.countDocuments();

    const pendingNominations = await Nomination.countDocuments({
      status: "Pending",
    });

    const acceptedNominations = await Nomination.countDocuments({
      status: "Accepted",
    });

    const rejectedNominations = await Nomination.countDocuments({
      status: "Rejected",
    });

    res.status(200).json({
      success: true,
      stats: {
        totalUsers,
        totalNominations,
        pendingNominations,
        acceptedNominations,
        rejectedNominations,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


const getAllNominations = async (req, res) => {
  try {
    const {
      search = "",
      status = "",
      page = 1,
      limit = 10,
    } = req.query;

    const filter = {};

    // Filter by nomination status
    if (status) {
      filter.status = status;
    }

    // Search by nominee name or nomination ID
    if (search) {
      filter.$or = [
        { nomineeName: { $regex: search, $options: "i" } },
        { nominationId: { $regex: search, $options: "i" } },
      ];
    }

    const skip = (Number(page) - 1) * Number(limit);

    const nominations = await Nomination.find(filter)
      .populate("user", "name email")
      .populate("award", "title")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    const total = await Nomination.countDocuments(filter);

    res.status(200).json({
      success: true,
      total,
      currentPage: Number(page),
      totalPages: Math.ceil(total / Number(limit)),
      nominations,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const updateNominationStatus = async (req, res) => {
  try {
    const { status, adminRemarks } = req.body;

    if (!["Accepted", "Rejected"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Status must be Accepted or Rejected",
      });
    }

    const updateData = { status };

    if (adminRemarks !== undefined) {
      updateData.adminRemarks = adminRemarks;
    }

    const nomination = await Nomination.findByIdAndUpdate(
      req.params.id,
      updateData,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!nomination) {
      return res.status(404).json({
        success: false,
        message: "Nomination not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Nomination status updated successfully",
      nomination,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


module.exports = {
  getDashboardStats,
  getAllNominations,
  updateNominationStatus,
};