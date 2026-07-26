import axios from "axios";

const API = "http://localhost:5000/api";

export const getBusLocation = async (busId, token) => {
  const response = await axios.get(`${API}/buses/${busId}/location`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};
