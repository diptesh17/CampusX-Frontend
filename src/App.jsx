import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import ProtectedRoute from "./auth/ProtectedRoute";
import Login from "./pages/Login";
import Register from "./pages/Register";

import CandidateDashboard from "./pages/candidate/Dashboard";
import CandidateProfile from "./pages/candidate/Profile";
import CandidateJobs from "./pages/candidate/Jobs";

import HRDashboard from "./pages/hr/Dashboard";
import CreateJob from "./pages/hr/CreateJob";
import HRJobs from "./pages/hr/Jobs";
import Applicants from "./pages/hr/Applicants";
import Applications from "./pages/candidate/Applications";
import JobAnalytics from "./pages/hr/JobAnalytics"; 


function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Candidate routes */}
        <Route
          path="/candidate"
          element={
            <ProtectedRoute role="CANDIDATE">
              <CandidateDashboard />
            </ProtectedRoute>
          }
        >
          <Route path="profile" element={<CandidateProfile />} />
          <Route path="jobs" element={<CandidateJobs />} />
          <Route path="applications" element={<Applications />} />
        </Route>

        {/* HR routes */}
        <Route
          path="/hr"
          element={
            <ProtectedRoute role="HR">
              <HRDashboard />
            </ProtectedRoute>
          }
        >
          <Route path="create-job" element={<CreateJob />} />
          
        </Route>

        <Route
  path="/hr"
  element={
    <ProtectedRoute role="HR">
      <HRDashboard />
    </ProtectedRoute>
  }
>
  <Route path="create-job" element={<CreateJob />} />
  <Route path="jobs" element={<HRJobs />} />
  <Route path="jobs/:jobId/applicants" element={<Applicants />} />
  <Route path="jobs/:jobId/analytics" element={<JobAnalytics />} />
</Route>




      </Routes>
    </BrowserRouter>
  );
}

export default App;
