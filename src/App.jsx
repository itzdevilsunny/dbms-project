import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './LandingPage';
import RecruiterDashboard from './RecruiterDashboard';
import StudentProfile from './StudentProfile';
import AdminDashboard from './AdminDashboard';
import GlobalNav from './GlobalNav';
import InternshipSearch from './InternshipSearch';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/recruiter" element={<RecruiterDashboard />} />
        <Route path="/student" element={<StudentProfile />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/search" element={<InternshipSearch />} />
      </Routes>
    </Router>
  );
};

export default App;
