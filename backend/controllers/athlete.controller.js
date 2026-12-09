import Athlete from "../models/athlete.model.js";

// Get All Athletes + Search + Filter
export const getAthletes = async (req, res) => {
  try {
    const { search, sport, university } = req.query;

    let filter = {};

    // Search by name
    if (search) {
      filter.name = {
        $regex: search,
        $options: "i",
      };
    }

    // Filter by sport
    if (sport) {
      filter.sport = {
        $regex: `^${sport}$`,
        $options: "i",
      };
    }

    // Filter by university
    if (university) {
      filter.university = {
        $regex: `^${university}$`,
        $options: "i",
      };
    }

    const athletes = await Athlete.find(filter);

    res.status(200).json({
      success: true,
      total: athletes.length,
      athletes,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Single Athlete
export const getAthleteById = async (req, res) => {
  try {
    const athlete = await Athlete.findById(req.params.id);

    if (!athlete) {
      return res.status(404).json({
        success: false,
        message: "Athlete not found",
      });
    }

    res.status(200).json({
      success: true,
      athlete,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Create Athlete
export const createAthlete = async (req, res) => {
  try {
    const athlete = await Athlete.create(req.body);

    res.status(201).json({
      success: true,
      message: "Athlete created successfully",
      athlete,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Update Athlete
export const updateAthlete = async (req, res) => {
  try {
    const athlete = await Athlete.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!athlete) {
      return res.status(404).json({
        success: false,
        message: "Athlete not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Athlete updated successfully",
      athlete,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete Athlete
export const deleteAthlete = async (req, res) => {
  try {
    const athlete = await Athlete.findByIdAndDelete(req.params.id);

    if (!athlete) {
      return res.status(404).json({
        success: false,
        message: "Athlete not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Athlete deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
