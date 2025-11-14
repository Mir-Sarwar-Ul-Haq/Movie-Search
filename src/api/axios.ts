import axios from "axios";

const apiKey = import.meta.env.VITE_API_KEY || "3996430e";
export const api = axios.create({
  baseURL: "https://www.omdbapi.com", // Fixed typo: ombdapi → omdbapi
  params: {
    apikey: apiKey, // Changed to lowercase 'apikey' as per OMDB API requirements
  },
});
