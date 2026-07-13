import apiClient from "../api/httpClient";

export async function loginRequest(username, password) {
  const response = await apiClient.post("/auth/login", { username, password });
  const token = response?.data?.token;

  if (!token) {
    throw new Error("Login failed. Please try again.");
  }

  return token;
}
