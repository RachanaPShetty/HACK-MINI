import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import Dashboard from "./pages/Dashboard";
import ProfileForm from "./pages/ProfileForm";
import Navbar from "./components/Navbar";

function App() {
  return (
    <Router>
      {/* ✅ Navbar shows on all pages */}
      <Navbar />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<ProfileForm />} />
        {/* Placeholder for future pages */}
        <Route path="/search" element={<div>Skill Search Page</div>} />
        <Route path="/admin" element={<div>Admin Page</div>} />
      </Routes>
    </Router>
  );
}

export default App;
