const HeroSection = ({ searchTerm, setSearchTerm, onSearch }) => {
  const handleSubmit = e => {
    e.preventDefault();
    onSearch();
  };

  return (
    <section className="bg-gradient-to-r from-blue-700 to-indigo-800 text-white py-20">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          Discover Student Athletes
        </h1>

        <p className="text-lg text-blue-100 max-w-2xl mx-auto mb-10">
          Explore talented student athletes, discover their achievements, sports
          profiles and academic information.
        </p>

        <form
          onSubmit={handleSubmit}
          className="max-w-2xl mx-auto flex bg-white rounded-xl p-2 shadow-lg">
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="Search athletes by name..."
            className="flex-1 px-4 py-3 text-gray-800 outline-none rounded-lg"
          />

          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold">
            Search
          </button>
        </form>

        <p className="text-sm text-blue-200 mt-5">
          Find talented athletes from different sports and universities.
        </p>
      </div>
    </section>
  );
};

export default HeroSection;
