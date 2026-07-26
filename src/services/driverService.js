import axios from "axios";

const API = "http://localhost:5000/api";

export const updateBusLocation = async (busId, latitude, longitude, token) => {
  const response = await axios.put(
    `${API}/buses/${busId}/location`,
    {
      latitude,
      longitude,
    },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  return response.data;
};
