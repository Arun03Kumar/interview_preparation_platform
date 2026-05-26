import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/ai",
});

export const sendMessage = async (message) => {
  const response = await API.post("/mock-interview", {
    message,
  });

  return response.data;
};
