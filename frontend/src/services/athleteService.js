import axios from "axios";

// const API_URL = "http://localhost:5000/api/athletes";
const API_URL = "https://student-athlete-directory.onrender.com/api/athletes";

// Get All Athletes
export const getAllAthletes = async (params = {}) => {
  const response = await axios.get(API_URL, { params });
  return response.data;
};

// Get Single Athlete
export const getAthleteById = async id => {
  const response = await axios.get(`${API_URL}/${id}`);
  return response.data;
};

export default getAllAthletes;
