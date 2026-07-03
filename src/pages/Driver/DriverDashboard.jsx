import "./DriverDashboard.css";
import { useState } from "react";

export default function DriverDashboard() {
  const [status, setStatus] = useState("Not Started");
  const [speed, setSpeed] = useState(0);
  const [location, setLocation] = useState("Depot");

  // Fake simulation
  const startTrip = () => {
    setStatus("On Route");

    let spd = 10;

    const interval = setInterval(() => {
      spd += 5;
      setSpeed(spd);

      if (spd < 60) {
        setLocation("Moving through Route A");
      } else {
        setLocation("Near College");
        clearInterval(interval);
        setStatus("Arriving Soon");
      }
    }, 1500);
  };

  const endTrip = () => {
    setStatus("Trip Ended");
    setSpeed(0);
    setLocation("Depot");
  };

  return (
    <div className="driver-container">
      <div className="driver-header">
        <h1>Driver Dashboard</h1>
        <p>Live Trip Control System</p>
      </div>

      <div className="driver-cards">
        <div className="card">
          <h3>Status</h3>
          <p>{status}</p>
        </div>

        <div className="card">
          <h3>Speed</h3>
          <p>{speed} km/h</p>
        </div>

        <div className="card">
          <h3>Location</h3>
          <p>{location}</p>
        </div>
      </div>

      <div className="controls">
        <button className="start" onClick={startTrip}>
          Start Trip
        </button>

        <button className="end" onClick={endTrip}>
          End Trip
        </button>
      </div>
    </div>
  );
}
