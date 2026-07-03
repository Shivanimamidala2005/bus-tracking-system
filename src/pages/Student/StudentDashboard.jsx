import "./StudentDashboard.css";
import MapView from "../../components/student/MapView";
import { calculateETA } from "../../utils/etaCalculator";

export default function StudentDashboard() {
  const distance = 8; // km (bus to college)
  const speed = 25; // km/h (from driver simulation)

  const eta = calculateETA(distance, speed);
  return (
    <div className="student-container">
      {/* Sidebar */}
      <div className="sidebar">
        <h2>🚍 Student Panel</h2>

        <ul>
          <li>Dashboard</li>
          <li>Live Tracking</li>
          <li>My Route</li>
          <li>Notifications</li>
          <li>Settings</li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="main">
        {/* Top Bar */}
        <div className="topbar">
          <h1>Live Bus Tracking</h1>
          <p>Track your bus in real-time</p>
        </div>

        {/* Cards Section */}
        <div className="cards">
          <div className="card blue">
            <h3>Bus Status</h3>
            <p>🟢 On Route</p>
          </div>

          <div className="card blue">
            <h3>Live ETA</h3>
            <p>{eta} mins</p>
          </div>

          <div className="card">
            <h3>Route</h3>
            <p>Hostel → College</p>
          </div>
        </div>

        {/* Map Section (Placeholder for now) */}
        <div className="map-box">
          <h3>Live Map View</h3>
          <MapView />
        </div>

        {/* Notification */}
        <div className="notification">
          🚨 Bus is arriving in 10 minutes. Be ready at your stop.
        </div>
      </div>
    </div>
  );
}
