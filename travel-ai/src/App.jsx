import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navigation from "./components/Navigation";
import Header from "./components/Header";
import HomePage from "./pages/HomePage";
import ItineraryPage from "./pages/ItineraryPage";

function App() {
  return (
    <Router>
      <div className="app-container">
        {/* Header */}
        <Header />

        {/* Sidebar */}
        <Navigation />

        {/* Main Content */}
        <div className="main-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/itinerary" element={<ItineraryPage />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
