import { MapContainer, TileLayer, Marker, Polyline } from "react-leaflet";
import { useState, useEffect } from "react";

export default function MapView() {
  const route = [
    [15.9129, 79.74], // Start (example)
    [15.92, 79.75],
    [15.93, 79.76],
    [15.94, 79.77], // College
  ];

  const [position, setPosition] = useState(route[0]);

  let index = 0;

  useEffect(() => {
    const interval = setInterval(() => {
      index++;

      if (index < route.length) {
        setPosition(route[index]);
      } else {
        clearInterval(interval);
      }
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <MapContainer
      center={route[0]}
      zoom={13}
      style={{ height: "300px", width: "100%" }}
    >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

      {/* Route Line */}
      <Polyline positions={route} color="blue" />

      {/* Moving Bus Marker */}
      <Marker position={position} />
    </MapContainer>
  );
}
