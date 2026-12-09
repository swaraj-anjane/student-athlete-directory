import { useEffect, useState } from "react";

import Navbar from "../components/navbar/Navbar";
import HeroSection from "../components/hero/HeroSection";
import AthleteCard from "../components/athletes/AthleteCard";

import { getAllAthletes } from "../services/athleteService";

const Home = () => {
  const [athletes, setAthletes] = useState([]);
  const [allAthletes, setAllAthletes] = useState([]);

  const [searchTerm, setSearchTerm] = useState("");
  const [sport, setSport] = useState("");
  const [university, setUniversity] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch all athletes for dropdown options
  useEffect(() => {
    const fetchAllAthletes = async () => {
      try {
        const data = await getAllAthletes();
        setAllAthletes(data.athletes);
      } catch (error) {
        console.error(error);
      }
    };

    fetchAllAthletes();
  }, []);

  // Search and Filter
  const handleSearch = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getAllAthletes({
        search: searchTerm,
        sport,
        university,
      });

      setAthletes(data.athletes);
    } catch (error) {
      console.error(error);
      setError("Unable to fetch athletes.");
    } finally {
      setLoading(false);
    }
  };

  // Initial API Call
  useEffect(() => {
    handleSearch();
  }, []);

  // Unique dropdown values
  const sports = [...new Set(allAthletes.map(athlete => athlete.sport))];

  const universities = [
    ...new Set(allAthletes.map(athlete => athlete.university)),
  ];

  return (
    <>
      <Navbar />

      <HeroSection
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        onSearch={handleSearch}
      />

      <section id="athletes" className="bg-gray-50 py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">
            Student Athlete Directory
          </h2>

          <p className="text-gray-600 mb-8">
            Explore talented athletes from different universities.
          </p>

          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <select
              value={sport}
              onChange={e => setSport(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-3 bg-white">
              <option value="">All Sports</option>

              {sports.map(item => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            <select
              value={university}
              onChange={e => setUniversity(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-3 bg-white">
              <option value="">All Universities</option>

              {universities.map(item => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            <button
              onClick={handleSearch}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg">
              Apply Filters
            </button>

            <button
              onClick={() => {
                setSearchTerm("");
                setSport("");
                setUniversity("");

                setTimeout(handleSearch, 0);
              }}
              className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-3 rounded-lg">
              Clear Filters
            </button>
          </div>

          {/* Results */}
          {loading && <p className="text-center py-10">Loading athletes...</p>}

          {error && <p className="text-center text-red-600">{error}</p>}

          {!loading && !error && athletes.length === 0 && (
            <p className="text-center text-gray-500 py-10">
              No athletes found.
            </p>
          )}

          {!loading && athletes.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {athletes.map(athlete => (
                <AthleteCard key={athlete._id} athlete={athlete} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section id="about" className="bg-white py-20 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Heading */}
          <div className="text-center mb-14">
            <span className="text-blue-600 font-semibold uppercase tracking-wider">
              About Us
            </span>

            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-3">
              Discover the World of Student Athletes
            </h2>

            <p className="text-gray-600 max-w-2xl mx-auto mt-4 leading-7">
              AthleteHub is a platform designed to showcase talented student
              athletes and their achievements across different sports and
              universities.
            </p>
          </div>

          {/* Mission and Vision */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <div className="bg-blue-50 p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">
                Our Mission
              </h3>

              <p className="text-gray-600 leading-7">
                Our mission is to provide student athletes with a platform where
                their sports achievements, skills and academic backgrounds can
                be discovered easily.
              </p>
            </div>

            <div className="bg-purple-50 p-8 rounded-2xl">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">
                Our Vision
              </h3>

              <p className="text-gray-600 leading-7">
                We aim to connect talented athletes with a wider audience and
                make discovering student sports talent simple and accessible.
              </p>
            </div>
          </div>

          {/* Features */}
          <div className="text-center mb-10">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-800">
              What We Offer
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="border border-gray-200 p-8 rounded-2xl shadow-sm hover:shadow-lg transition">
              <div className="text-4xl mb-4">🔍</div>
              <h4 className="text-xl font-bold text-gray-800 mb-3">
                Easy Search
              </h4>
              <p className="text-gray-600 leading-7">
                Quickly find student athletes by searching their names.
              </p>
            </div>

            <div className="border border-gray-200 p-8 rounded-2xl shadow-sm hover:shadow-lg transition">
              <div className="text-4xl mb-4">🏆</div>
              <h4 className="text-xl font-bold text-gray-800 mb-3">
                Athlete Profiles
              </h4>
              <p className="text-gray-600 leading-7">
                Explore athlete achievements, sports and academic details.
              </p>
            </div>

            <div className="border border-gray-200 p-8 rounded-2xl shadow-sm hover:shadow-lg transition">
              <div className="text-4xl mb-4">🎯</div>
              <h4 className="text-xl font-bold text-gray-800 mb-3">
                Smart Filters
              </h4>
              <p className="text-gray-600 leading-7">
                Filter athletes based on their sport and university.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
