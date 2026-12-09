import { Link } from "react-router-dom";

const AthleteCard = ({ athlete }) => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300">
      {/* Athlete Image */}
      <img
        src={athlete.image}
        alt={athlete.name}
        className="w-full h-52 object-cover"
      />

      {/* Athlete Information */}
      <div className="p-5">
        <h3 className="text-xl font-bold text-gray-800">{athlete.name}</h3>

        <p className="text-blue-600 font-medium mt-1">{athlete.sport}</p>

        <p className="text-gray-600 text-sm mt-3">
          University: {athlete.university}
        </p>

        <p className="text-gray-600 text-sm mt-2">
          Location: {athlete.location}
        </p>

        <p className="text-gray-700 text-sm mt-3">
          Achievement: {athlete.achievement}
        </p>

        {/* View Profile Button */}
        <Link
          to={`/athlete/${athlete._id}`}
          className="block text-center bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg mt-5">
          View Profile
        </Link>
      </div>
    </div>
  );
};

export default AthleteCard;
