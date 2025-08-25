import axios from "axios";

const API_URL = "http://localhost:4001/api/auth"; // Your backend URL

export const register = (data) => axios.post(`${API_URL}/register`, data);
export const login = (data) => axios.post(`${API_URL}/login`, data);
export const getProfile = (token) =>
  axios.get(`${API_URL}/profile`, { headers: { Authorization: `Bearer ${token}` } });
