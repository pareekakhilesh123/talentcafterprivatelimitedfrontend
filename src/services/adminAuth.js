import axios from "axios";
import api from "./api";

const API = "http://localhost:5000/api/admin";

export const adminLogin = (data) => {
  return axios.post(`${API}/login`, data);
};


