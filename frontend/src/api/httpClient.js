import axios from "axios";
import { API_BASE_URL } from "../config/apiConfig";
import { getToken } from "../auth/tokenStorage";

const apiClient = axios.create({
  baseURL: API_BASE_URL,
});

apiClient.interceptors.request.use((config) => {
  const token = getToken();

  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

let unauthorizedHandler = null;

export function setUnauthorizedHandler(handler) {
  unauthorizedHandler = handler;
}

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error?.response?.status === 401) {
      error.isSessionExpired = true;
      unauthorizedHandler?.(error?.response?.data?.error);
    }

    return Promise.reject(error);
  }
);

export default apiClient;
