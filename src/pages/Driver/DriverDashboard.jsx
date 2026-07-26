import "./DriverDashboard.css";
import { useState, useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import { updateBusLocation } from "../../services/driverService";

export default function DriverDashboard() {
  const { token } = useContext(AuthContext);

  const busId = "6a535e3e22015ae9005356f2";

  const [status, setStatus] = useState("Not Started");
  const [speed, setSpeed] = useState(0);

  const [latitude, setLatitude] = useState("17.3850");
  const [longitude, setLongitude] = useState("78.4867");

  const [message, setMessage] = useState("");

  const startTrip = () => {
    setStatus("On Route");
    setSpeed(35);
  };

  const endTrip = () => {
    setStatus("Trip Ended");
    setSpeed(0);
  };

  const handleUpdateLocation = async () => {
    try {
      console.log("Token:", token);

      const response = await updateBusLocation(
        busId,
        Number(latitude),
        Number(longitude),
        token,
      );

      console.log("Response:", response);

      setMessage("✅ Location Updated Successfully");
    } catch (err) {
      console.log(err);

      if (err.response) {
        console.log("Status:", err.response.status);
        console.log("Response:", err.response.data);
      } else {
        console.log("Message:", err.message);
      }

      setMessage("❌ Failed to Update Location");
    }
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
      </div>

      <div className="controls">
        <button className="start" onClick={startTrip}>
          Start Trip
        </button>

        <button className="end" onClick={endTrip}>
          End Trip
        </button>
      </div>

      <div style={{ marginTop: "30px" }}>
        <h2>Update Bus Location</h2>

        <input
          type="number"
          step="0.000001"
          placeholder="Latitude"
          value={latitude}
          onChange={(e) => setLatitude(e.target.value)}
          style={{
            width: "250px",
            padding: "10px",
            marginBottom: "10px",
          }}
        />

        <br />

        <input
          type="number"
          step="0.000001"
          placeholder="Longitude"
          value={longitude}
          onChange={(e) => setLongitude(e.target.value)}
          style={{
            width: "250px",
            padding: "10px",
            marginBottom: "15px",
          }}
        />

        <br />

        <button onClick={handleUpdateLocation}>Update Location</button>

        <p style={{ marginTop: "15px" }}>{message}</p>
      </div>
    </div>
  );
}
