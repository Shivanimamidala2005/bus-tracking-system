import {
  MapContainer,
  TileLayer,
  Marker,
  Polyline,
  useMap,
} from "react-leaflet";
import { useEffect, useState, useContext } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

import { busRoute } from "../../data/busRoute";
import { getBusLocation } from "../../services/busService";
import { AuthContext } from "../../context/AuthContext";

// Fix default Leaflet marker
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

const busIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

function ChangeMapView({ center }) {
  const map = useMap();

  useEffect(() => {
    console.log("Moving map to:", center);

    map.flyTo(center, map.getZoom(), {
      animate: true,
      duration: 1,
    });
  }, [center, map]);

  return null;
}

export default function MapView() {
  const { token } = useContext(AuthContext);

  const busId = "6a535e3e22015ae9005356f2";

  const [position, setPosition] = useState(busRoute[0]);

  useEffect(() => {
    if (!token) return;

    const fetchLocation = async () => {
      try {
        const data = await getBusLocation(busId, token);

        const newPosition = [
          Number(data.currentLocation.latitude),
          Number(data.currentLocation.longitude),
        ];

        console.log("Old:", position);
        console.log("New:", newPosition);

        setPosition([...newPosition]);
      } catch (err) {
        console.error(err);
      }
    };

    fetchLocation();

    const interval = setInterval(fetchLocation, 5000);

    return () => clearInterval(interval);
  }, [token]);

  useEffect(() => {
    console.log("Position state updated:", position);
  }, [position]);

  return (
    <MapContainer
      center={position}
      zoom={15}
      style={{ height: "400px", width: "100%" }}
      whenReady={(e) => {
        console.log("Map Ready", e.target);
      }}
    >
      <ChangeMapView center={position} />

      <TileLayer
        attribution="&copy; OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <Polyline positions={busRoute} color="blue" />

      <Marker key={position.join(",")} position={position} icon={busIcon} />
    </MapContainer>
  );
}
