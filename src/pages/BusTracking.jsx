import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import { getBusLocation } from "../services/busService";

// This component recenters the map whenever the position changes
function ChangeView({ center }) {
  const map = useMap();

  useEffect(() => {
    map.setView(center, map.getZoom());
  }, [center, map]);

  return null;
}

const BusTracking = () => {
  // Replace with your actual Bus ID
  const busId = "6a535e3e22015ae9005356f2";

  // Replace with your actual JWT Token
  const token =
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZhNTBmNjM3Y2M5ZWY5Yzc4ZGFmYjdlZCIsInJvbGUiOiJzdHVkZW50IiwiaWF0IjoxNzgzODUwODg5LCJleHAiOjE3ODQ0NTU2ODl9.JnIrXMqzdsbqhSylNigFRGk1VtC4ZjEiBgHooTWSYgk";

  const [position, setPosition] = useState([17.385, 78.4867]);
  const [busNumber, setBusNumber] = useState("");

  useEffect(() => {
    const fetchLocation = async () => {
      try {
        const data = await getBusLocation(busId, token);

        console.log("Latest Location:", data.currentLocation);

        setBusNumber(data.busNumber);

        setPosition([
          data.currentLocation.latitude,
          data.currentLocation.longitude,
        ]);
      } catch (error) {
        console.error("Error fetching location:", error);
      }
    };

    // Initial fetch
    fetchLocation();

    // Refresh every 5 seconds
    const interval = setInterval(fetchLocation, 5000);

    return () => clearInterval(interval);
  }, []);
  useEffect(() => {
    console.log("Position State Changed:", position);
  }, [position]);

  return (
    <div>
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
        Smart Bus Live Tracking 🚍
      </h2>

      <MapContainer
        center={position}
        zoom={15}
        style={{ height: "500px", width: "100%" }}
      >
        <ChangeView center={position} />

        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <Marker position={position}>
          <Popup>
            <strong>{busNumber}</strong>
            <br />
            Latitude: {position[0]}
            <br />
            Longitude: {position[1]}
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
};

export default BusTracking;
