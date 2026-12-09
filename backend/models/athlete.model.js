import mongoose from "mongoose";

const athleteSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    sport: {
      type: String,
      required: true,
    },

    university: {
      type: String,
      required: true,
    },

    location: {
      type: String,
      required: true,
    },

    achievement: {
      type: String,
      default: "Not specified",
    },

    image: {
      type: String,
      default: "",
    },

    age: {
      type: Number,
    },

    gender: {
      type: String,
    },

    bio: {
      type: String,
    },
  },
  {
    timestamps: true,
  },
);

const Athlete = mongoose.model("Athlete", athleteSchema);

export default Athlete;
