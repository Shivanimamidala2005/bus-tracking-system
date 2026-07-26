import axios from "axios";

const API = "http://localhost:5000/api/auth";

export const loginUser = async (email, password) => {
  const response = await axios.post(`${API}/login`, {
    email,
    password,
  });

  return response.data;
};
