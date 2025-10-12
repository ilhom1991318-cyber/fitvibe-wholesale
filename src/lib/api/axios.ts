// lib/axios.ts
import axios from "axios";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL, // Use .env variable
  timeout: 10000, // 10 seconds timeout
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
    "Cache-Control": "no-cache",
  },
  params: {
    is_wholesale: 1,
    t: Date.now(), // 🧠 prevents Next.js from deduplicating during SSR
  },
});

// Add token to each POST, PUT, DELETE request
api.interceptors.request.use((config) => {
  if (
    typeof window !== "undefined" &&
    ["post", "put", "delete"].includes(config.method || "")
  ) {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

export default api;
