import axios from "axios";
import { API_URL } from "./config";

// 1. Déclarez une variable pour stocker la fonction logout
let onLogoutCallback = () => {};

// 2. Créez une fonction pour définir le callback
export const setLogoutCallback = (callback) => {
  onLogoutCallback = callback;
};

const baseURL = API_URL;
const api = axios.create({
  baseURL: baseURL, 
  // timeout: 10000,
});

// Ajouter automatiquement le token
api.interceptors.request.use((config) => {
  const auth = localStorage.getItem("auth");
  const token = auth ? JSON.parse(auth).token : null;
  if (token) {
    // Note : Correction de la syntaxe de Bearer ${token}
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Interception des erreurs
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // 3. Appeler le callback de déconnexion stocké
      onLogoutCallback();
      // On rejette la promesse pour que le composant appelant sache qu'il y a une erreur
      return Promise.reject(error);
    }
    return Promise.reject(error);
  }
);

export default api;