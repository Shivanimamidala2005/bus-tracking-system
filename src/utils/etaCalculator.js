// Simple but realistic ETA prediction model

export function calculateETA(distanceKm, speedKmph, trafficFactor = 1.2) {
  if (speedKmph === 0) return "Unknown";

  // Adjust speed based on traffic
  const effectiveSpeed = speedKmph / trafficFactor;

  // Time in hours
  const timeHours = distanceKm / effectiveSpeed;

  // Convert to minutes
  const timeMinutes = Math.round(timeHours * 60);

  return timeMinutes;
}
