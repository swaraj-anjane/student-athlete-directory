import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getAthleteById } from "../services/athleteService";

const AthleteDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [athlete, setAthlete] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch Athlete Details
  useEffect(() => {
    const fetchAthlete = async () => {
      try {
        setLoading(true);

        const data = await getAthleteById(id);

        setAthlete(data.athlete);
      } catch (error) {
        setError(
          error.response?.data?.message || "Failed to load athlete details",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchAthlete();
  }, [id]);

  // Loading State
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h2 className="text-xl font-semibold">Loading Athlete Details...</h2>
      </div>
    );
  }

  // Error State
  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <h2 className="text-xl text-red-600">{error}</h2>

        <button
          onClick={() => navigate("/")}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg">
          Back to Directory
        </button>
      </div>
    );
  }

  if (!athlete) return null;

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden">
        {/* Athlete Image */}
        <img
          src={athlete.image}
          alt={athlete.name}
          className="w-full h-80 object-cover"
        />

        {/* Athlete Information */}
        <div className="p-8">
          <h1 className="text-3xl font-bold text-gray-800">{athlete.name}</h1>

          <p className="text-blue-600 font-semibold mt-2">{athlete.sport}</p>

          <div className="mt-6 space-y-4 text-gray-700">
            <p>
              <strong>University:</strong> {athlete.university}
            </p>

            <p>
              <strong>Location:</strong> {athlete.location}
            </p>

            <p>
              <strong>Achievement:</strong> {athlete.achievement}
            </p>

            <p>
              <strong>Age:</strong> {athlete.age}
            </p>

            <p>
              <strong>Gender:</strong> {athlete.gender}
            </p>

            <div>
              <strong>About:</strong>
              <p className="mt-2">{athlete.bio}</p>
            </div>
          </div>

          {/* Back Button */}
          <button
            onClick={() => navigate("/")}
            className="mt-8 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg transition">
            Back to Directory
          </button>
        </div>
      </div>
    </div>
  );
};

export default AthleteDetails;
