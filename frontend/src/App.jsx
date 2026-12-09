import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import AthleteDetails from "./pages/AthleteDetails";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/athlete/:id" element={<AthleteDetails />} />
    </Routes>
  );
}

export default App;
