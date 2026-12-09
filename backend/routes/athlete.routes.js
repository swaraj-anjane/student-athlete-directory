import express from "express";

import {
  getAthletes,
  getAthleteById,
  createAthlete,
  updateAthlete,
  deleteAthlete,
} from "../controllers/athlete.controller.js";

const router = express.Router();

// Get All Athletes + Search + Filter
router.get("/", getAthletes);

// Get Single Athlete
router.get("/:id", getAthleteById);

// Create Athlete
router.post("/", createAthlete);

// Update Athlete
router.put("/:id", updateAthlete);

// Delete Athlete
router.delete("/:id", deleteAthlete);

export default router;
