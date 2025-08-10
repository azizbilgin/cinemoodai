import axios from 'axios';

const BASE_URL = 'https://localhost:7104/api'; // API base URL

const TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJuYW1laWQiOiJhYzJjODljMC1lMDhhLTQwMDEtYjIxOS0yMzFhYmNkNzI4OTAiLCJ1bmlxdWVfbmFtZSI6ImF6aXpiaWxnaW4iLCJuYmYiOjE3NTQzMTM5NDUsImV4cCI6MTc1NDkxODc0NSwiaWF0IjoxNzU0MzEzOTQ1fQ.EXY-X_sV8Bgv5QNujn6Ji3b0qfOSr0OLG5l3rbatwwQ'; // token

const axiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Authorization': `Bearer ${TOKEN}`,
    'Content-Type': 'application/json'
  }
});

export const getRecommendation = async (mood) => {
  const response = await axiosInstance.post('/Recommendation', { mood });
  return response.data;
};


