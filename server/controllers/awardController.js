
const Award = require("../models/Award");

const getAwards = async (req, res) => {
  try {
    const awards = await Award.find({ isActive: true });

    res.status(200).json({
      success: true,
      message: "Awards fetched successfully",
      count: awards.length,
      awards,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


const createAward = async (req, res) => {
  try {
    const { title, description, eligibilityCriteria } = req.body;

    if (!title || !description || !eligibilityCriteria) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields",
      });
    }

    const award = await Award.create({
      title,
      description,
      eligibilityCriteria,
    });

    res.status(201).json({
      success: true,
      message: "Award created successfully",
      award,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const updateAward = async (req, res) => {
  try {
    const { title, description, eligibilityCriteria, isActive } = req.body;

    const award = await Award.findByIdAndUpdate(
      req.params.id,
      {
        title,
        description,
        eligibilityCriteria,
        isActive,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!award) {
      return res.status(404).json({
        success: false,
        message: "Award not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Award updated successfully",
      award,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getAwards,
  createAward,
  updateAward,
};
