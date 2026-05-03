// src/services/authService.js
import axios from 'axios';

const API_URL = 'https://tu-api.com/api/auth';

export const login = async (username, password) => {
  const response = await axios.post(`/api/Auth/login`, { username, password });
  if (response.data.token) {
    // Guardamos el token para futuras peticiones
    localStorage.setItem('userToken', response.data.token);
  }
  return response.data;
};

export const logout = () => {
  localStorage.removeItem('userToken');
};