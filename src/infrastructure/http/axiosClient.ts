import axios from "axios";

export const apiClient = axios.create({
  baseURL: "https://ghibliapi.vercel.app",
  timeout: 30000,
});
