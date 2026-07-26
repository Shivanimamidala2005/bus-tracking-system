import { Routes, Route } from "react-router-dom";

import Landing from "./pages/Landing/Landing";
import Login from "./pages/Login/Login";
import StudentDashboard from "./pages/Student/StudentDashboard";
import DriverDashboard from "./pages/Driver/DriverDashboard";
import AdminDashboard from "./pages/Admin/AdminDashboard";
import BusTracking from "./pages/BusTracking";

function App() {
  return (
    <Routes>
      {/* Public Pages */}
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />

      {/* Dashboards */}
      <Route path="/student" element={<StudentDashboard />} />
      <Route path="/driver" element={<DriverDashboard />} />
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="/tracking" element={<BusTracking />} />
    </Routes>
  );
}

export default App;
