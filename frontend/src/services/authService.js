import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

// Automatically attach token
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");

  if (token) {
    req.headers.Authorization = token;
  }

  return req;
});

// ---------------- AUTH ----------------

export const registerUser = async (userData) => {
  const response = await API.post("/auth/register", userData);

  return response.data;
};

export const loginUser = async (userData) => {
  const response = await API.post("/auth/login", userData);

  localStorage.setItem("token", response.data.token);

  return response.data;
};

// ---------------- QUESTIONS ----------------

export const getQuestions = async () => {
  const response = await API.get("/questions");

  return response.data;
};

export const submitAnswer = async (data) => {
  const response = await API.post("/questions/submit", data);

  return response.data;
};

// ---------------- LEADERBOARD ----------------

export const getLeaderboard = async () => {
  const response = await API.get("/leaderboard");

  return response.data;
};
